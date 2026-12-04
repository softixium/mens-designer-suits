import {
  CartItem,
  Product,
  SUIT_SIZES,
  SizeInventory,
  StockStatus,
  StoreState,
  SuitSize,
  AdminCredentials,
} from '../types/store';

export interface ProductFilterOptions {
  searchQuery?: string;
  collectionId?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
  includeInactive?: boolean;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTotalStock(inventory: SizeInventory): number {
  return SUIT_SIZES.reduce((sum, size) => sum + Math.max(0, Number(inventory[size] || 0)), 0);
}

export function getStockStatus(quantity: number, lowStockThreshold = 2): StockStatus {
  if (quantity <= 0) return 'out_of_stock';
  if (quantity <= lowStockThreshold) return 'low_stock';
  return 'in_stock';
}

export function getProductStockStatus(product: Product, lowStockThreshold = 2): StockStatus {
  const total = getTotalStock(product.inventory);
  if (total <= 0) return 'out_of_stock';
  const hasAnyLow = SUIT_SIZES.some((size) => {
    const qty = product.inventory[size] ?? 0;
    return qty > 0 && qty <= lowStockThreshold;
  });
  if (total <= lowStockThreshold * 2 || hasAnyLow) {
    return 'low_stock';
  }
  return 'in_stock';
}

export function filterProducts(products: Product[], options: ProductFilterOptions = {}): Product[] {
  const {
    searchQuery = '',
    collectionId = 'all',
    sortBy = 'featured',
    includeInactive = false,
  } = options;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (!includeInactive && !product.active) return false;
    if (collectionId !== 'all' && product.collectionId !== collectionId) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      product.name,
      product.sku,
      product.fabric,
      product.mill,
      product.colorway,
      product.fit,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    // 'featured'
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export interface CartCalculation {
  lineItems: Array<{
    product: Product;
    size: SuitSize;
    quantity: number;
    availableStock: number;
    lineTotal: number;
  }>;
  totalItems: number;
  subtotal: number;
}

export function calculateCartTotals(cart: CartItem[], products: Product[]): CartCalculation {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const lineItems: CartCalculation['lineItems'] = [];
  let totalItems = 0;
  let subtotal = 0;

  for (const item of cart) {
    const product = productMap.get(item.productId);
    if (!product || !product.active) continue;
    const availableStock = Math.max(0, product.inventory[item.size] ?? 0);
    const quantity = Math.max(0, item.quantity);
    if (quantity === 0) continue;

    const lineTotal = product.price * quantity;
    lineItems.push({
      product,
      size: item.size,
      quantity,
      availableStock,
      lineTotal,
    });
    totalItems += quantity;
    subtotal += lineTotal;
  }

  return { lineItems, totalItems, subtotal };
}

export function validateCartForCheckout(
  cart: CartItem[],
  products: Product[]
): { valid: boolean; errors: string[] } {
  if (cart.length === 0) {
    return { valid: false, errors: ['Your shopping bag is empty.'] };
  }

  const productMap = new Map(products.map((p) => [p.id, p]));
  const errors: string[] = [];

  for (const item of cart) {
    const product = productMap.get(item.productId);
    if (!product || !product.active) {
      errors.push('One or more selected suits are no longer available.');
      continue;
    }
    const available = product.inventory[item.size] ?? 0;
    if (item.quantity > available) {
      errors.push(
        `${product.name} (Size ${item.size}) only has ${available} ${
          available === 1 ? 'unit' : 'units'
        } available.`
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

export function applyOrderToInventory(products: Product[], cart: CartItem[]): Product[] {
  const deductions = new Map<string, number>();
  for (const item of cart) {
    const key = `${item.productId}::${item.size}`;
    deductions.set(key, (deductions.get(key) ?? 0) + item.quantity);
  }

  return products.map((product) => {
    let changed = false;
    const nextInventory: SizeInventory = { ...product.inventory };

    for (const size of SUIT_SIZES) {
      const deduct = deductions.get(`${product.id}::${size}`) ?? 0;
      if (deduct > 0) {
        nextInventory[size] = Math.max(0, (nextInventory[size] ?? 0) - deduct);
        changed = true;
      }
    }

    if (!changed) return product;
    return {
      ...product,
      inventory: nextInventory,
      updatedAt: new Date().toISOString(),
    };
  });
}

export interface DashboardMetrics {
  activeProductsCount: number;
  totalProductsCount: number;
  totalUnitsInStock: number;
  totalCatalogValue: number;
  lowStockProductCount: number;
  outOfStockSizeSlots: number;
  openInquiriesCount: number;
  totalOrdersCount: number;
  demoOrderRevenue: number;
}

export function computeDashboardMetrics(state: StoreState): DashboardMetrics {
  const threshold = state.siteContent.lowStockThreshold ?? 2;
  let totalUnitsInStock = 0;
  let totalCatalogValue = 0;
  let lowStockProductCount = 0;
  let outOfStockSizeSlots = 0;

  for (const product of state.products) {
    const units = getTotalStock(product.inventory);
    totalUnitsInStock += units;
    totalCatalogValue += units * product.price;

    if (getProductStockStatus(product, threshold) !== 'in_stock') {
      lowStockProductCount += 1;
    }

    for (const size of SUIT_SIZES) {
      if ((product.inventory[size] ?? 0) === 0) {
        outOfStockSizeSlots += 1;
      }
    }
  }

  const openInquiriesCount = state.inquiries.filter(
    (inq) => inq.status === 'new' || inq.status === 'contacted'
  ).length;

  const demoOrderRevenue = state.orders.reduce((sum, ord) => sum + ord.subtotal, 0);

  return {
    activeProductsCount: state.products.filter((p) => p.active).length,
    totalProductsCount: state.products.length,
    totalUnitsInStock,
    totalCatalogValue,
    lowStockProductCount,
    outOfStockSizeSlots,
    openInquiriesCount,
    totalOrdersCount: state.orders.length,
    demoOrderRevenue,
  };
}

export function validateAdminCredentials(
  inputEmail: string,
  inputPassword: string,
  storedCredentials: AdminCredentials
): boolean {
  const cleanEmail = inputEmail.trim().toLowerCase();
  const targetEmail = storedCredentials.email.trim().toLowerCase();
  return cleanEmail === targetEmail && inputPassword === storedCredentials.password;
}
