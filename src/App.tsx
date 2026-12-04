import { useEffect, useMemo, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CartDrawer } from './components/CartDrawer';
import { CraftsmanshipConcierge } from './components/CraftsmanshipConcierge';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StorefrontFooter } from './components/StorefrontFooter';
import { StorefrontHeader } from './components/StorefrontHeader';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminLogin } from './components/admin/AdminLogin';
import {
  AdminCredentials,
  CartItem,
  Collection,
  DemoOrder,
  DemoOrderStatus,
  Inquiry,
  Product,
  SiteContent,
  StoreState,
  SuitSize,
} from './types/store';
import {
  loadAdminAuthSession,
  loadCart,
  loadStoreState,
  resetStoreState,
  saveAdminAuthSession,
  saveCart,
  saveStoreState,
} from './utils/storage';
import {
  applyOrderToInventory,
  calculateCartTotals,
  filterProducts,
} from './utils/storeLogic';

export default function App() {
  const [storeState, setStoreState] = useState<StoreState>(() => loadStoreState());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [viewMode, setViewMode] = useState<'storefront' | 'admin'>(() =>
    window.location.hash === '#admin' ? 'admin' : 'storefront'
  );
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() =>
    loadAdminAuthSession()
  );

  // Storefront UI state
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>(
    'featured'
  );
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [preselectedInquiryProduct, setPreselectedInquiryProduct] = useState<string | undefined>(
    undefined
  );

  // Sync LocalStorage whenever state changes
  useEffect(() => {
    saveStoreState(storeState);
  }, [storeState]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    document.title = `${storeState.siteContent.brandName || 'YOUR BRAND NAME'} — Luxury Men's Designer Suits`;
  }, [storeState.siteContent.brandName]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setViewMode('admin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterProducts(storeState.products, {
        searchQuery,
        collectionId: selectedCollectionId,
        sortBy,
        includeInactive: false,
      }),
    [storeState.products, searchQuery, selectedCollectionId, sortBy]
  );

  const activeProduct = useMemo(
    () => storeState.products.find((p) => p.id === activeProductId) ?? null,
    [storeState.products, activeProductId]
  );

  const cartSummary = useMemo(
    () => calculateCartTotals(cart, storeState.products),
    [cart, storeState.products]
  );

  // Storefront Handlers
  const handleAddToCart = (productId: string, size: SuitSize, quantity: number) => {
    const product = storeState.products.find((p) => p.id === productId);
    if (!product) return;
    const maxAvail = product.inventory[size] ?? 0;
    if (maxAvail <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: Math.min(maxAvail, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId, size, quantity: Math.min(maxAvail, quantity) }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, size: SuitSize, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, size);
      return;
    }
    const product = storeState.products.find((p) => p.id === productId);
    const maxAvail = product ? product.inventory[size] ?? 0 : quantity;

    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.min(maxAvail, quantity) }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, size: SuitSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleCompleteDemoOrder = (customer: {
    customerName: string;
    email: string;
    phone: string;
    shippingCity: string;
    notes: string;
  }): DemoOrder => {
    const calc = calculateCartTotals(cart, storeState.products);
    const newOrder: DemoOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: `YBN-2026-${String(1042 + storeState.orders.length)}`,
      customerName: customer.customerName,
      email: customer.email,
      phone: customer.phone,
      shippingCity: customer.shippingCity,
      notes: customer.notes,
      items: calc.lineItems.map((li) => ({
        productId: li.product.id,
        sku: li.product.sku,
        productName: li.product.name,
        size: li.size,
        quantity: li.quantity,
        unitPrice: li.product.price,
      })),
      subtotal: calc.subtotal,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setStoreState((prev) => ({
      ...prev,
      products: applyOrderToInventory(prev.products, cart),
      orders: [newOrder, ...prev.orders],
    }));
    setCart([]);
    return newOrder;
  };

  const handleSubmitInquiry = (
    data: Omit<Inquiry, 'id' | 'status' | 'adminNotes' | 'createdAt'>
  ) => {
    const newInquiry: Inquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      status: 'new',
      adminNotes: '',
      createdAt: new Date().toISOString(),
    };
    setStoreState((prev) => ({
      ...prev,
      inquiries: [newInquiry, ...prev.inquiries],
    }));
  };

  // Admin Handlers
  const openAdminPortal = () => {
    window.location.hash = 'admin';
    setViewMode('admin');
    window.scrollTo({ top: 0 });
  };

  const returnToStorefront = () => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setViewMode('storefront');
    window.scrollTo({ top: 0 });
  };

  const handleAdminSignIn = () => {
    saveAdminAuthSession(true);
    setAdminAuthenticated(true);
  };

  const handleAdminSignOut = () => {
    saveAdminAuthSession(false);
    setAdminAuthenticated(false);
  };

  const handleSaveProduct = (product: Product) => {
    setStoreState((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products],
      };
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setStoreState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleSaveCollection = (collection: Collection) => {
    setStoreState((prev) => {
      const exists = prev.collections.some((c) => c.id === collection.id);
      return {
        ...prev,
        collections: exists
          ? prev.collections.map((c) => (c.id === collection.id ? collection : c))
          : [...prev.collections, collection],
      };
    });
  };

  const handleDeleteCollection = (collectionId: string) => {
    setStoreState((prev) => ({
      ...prev,
      collections: prev.collections.filter((c) => c.id !== collectionId),
    }));
    if (selectedCollectionId === collectionId) {
      setSelectedCollectionId('all');
    }
  };

  const handleUpdateSizeStock = (productId: string, size: SuitSize, quantity: number) => {
    setStoreState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              inventory: { ...p.inventory, [size]: Math.max(0, quantity) },
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    }));
  };

  const handleUpdateInquiry = (
    inquiryId: string,
    updates: Partial<Pick<Inquiry, 'status' | 'adminNotes'>>
  ) => {
    setStoreState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === inquiryId ? { ...inq, ...updates } : inq
      ),
    }));
  };

  const handleUpdateOrderStatus = (orderId: string, status: DemoOrderStatus) => {
    setStoreState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => (ord.id === orderId ? { ...ord, status } : ord)),
    }));
  };

  const handleSaveContent = (siteContent: SiteContent) => {
    setStoreState((prev) => ({ ...prev, siteContent }));
  };

  const handleSaveCredentials = (adminCredentials: AdminCredentials) => {
    setStoreState((prev) => ({ ...prev, adminCredentials }));
  };

  const handleResetDemoData = () => {
    const fresh = resetStoreState();
    setStoreState(fresh);
    setCart([]);
    setSelectedCollectionId('all');
    setSearchQuery('');
  };

  // Render Admin Experience
  if (viewMode === 'admin') {
    if (!adminAuthenticated) {
      return (
        <AdminLogin
          brandName={storeState.siteContent.brandName}
          storedCredentials={storeState.adminCredentials}
          onSuccess={handleAdminSignIn}
          onReturnStorefront={returnToStorefront}
        />
      );
    }

    return (
      <AdminLayout
        state={storeState}
        onViewStorefront={returnToStorefront}
        onSignOut={handleAdminSignOut}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onSaveCollection={handleSaveCollection}
        onDeleteCollection={handleDeleteCollection}
        onUpdateSizeStock={handleUpdateSizeStock}
        onUpdateInquiry={handleUpdateInquiry}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onSaveContent={handleSaveContent}
        onSaveCredentials={handleSaveCredentials}
        onResetDemoData={handleResetDemoData}
      />
    );
  }

  // Render Public Storefront Experience
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2] text-[#141413]">
      <StorefrontHeader
        brandName={storeState.siteContent.brandName}
        announcementEnabled={storeState.siteContent.announcementEnabled}
        announcementText={storeState.siteContent.announcementText}
        cartCount={cartSummary.totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection siteContent={storeState.siteContent} />

        <CatalogSection
          collections={storeState.collections}
          products={filteredProducts}
          selectedCollectionId={selectedCollectionId}
          searchQuery={searchQuery}
          sortBy={sortBy}
          lowStockThreshold={storeState.siteContent.lowStockThreshold}
          onSelectCollection={setSelectedCollectionId}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={(product) => setActiveProductId(product.id)}
        />

        <CraftsmanshipConcierge
          siteContent={storeState.siteContent}
          products={storeState.products}
          preselectedProductName={preselectedInquiryProduct}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </main>

      <StorefrontFooter
        siteContent={storeState.siteContent}
        onOpenAdmin={openAdminPortal}
      />

      <ProductDetailModal
        product={activeProduct}
        collection={storeState.collections.find(
          (c) => c.id === activeProduct?.collectionId
        )}
        lowStockThreshold={storeState.siteContent.lowStockThreshold}
        onClose={() => setActiveProductId(null)}
        onAddToCart={handleAddToCart}
        onInquireProduct={(productName) => {
          setPreselectedInquiryProduct(productName);
          document.getElementById('concierge')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        products={storeState.products}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCompleteDemoOrder={handleCompleteDemoOrder}
      />
    </div>
  );
}
