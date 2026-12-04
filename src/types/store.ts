export const SUIT_SIZES = ['46', '48', '50', '52', '54', '56'] as const;
export type SuitSize = (typeof SUIT_SIZES)[number];

export type SizeInventory = Record<SuitSize, number>;

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Collection {
  id: string;
  name: string;
  slug: string;
  season: string;
  description: string;
  featured: boolean;
  sortOrder: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  collectionId: string;
  price: number;
  fabric: string;
  mill: string;
  fit: string;
  construction: string;
  colorway: string;
  description: string;
  details: string[];
  imageUrl: string;
  featured: boolean;
  active: boolean;
  inventory: SizeInventory;
  updatedAt: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'scheduled' | 'archived';

export interface Inquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: 'Private Fitting' | 'Made-to-Measure' | 'Wardrobe Consultation' | 'Product Inquiry';
  preferredDate: string;
  productInterest?: string;
  message: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt: string;
}

export type DemoOrderStatus = 'confirmed' | 'preparing' | 'dispatched';

export interface DemoOrderItem {
  productId: string;
  sku: string;
  productName: string;
  size: SuitSize;
  quantity: number;
  unitPrice: number;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  shippingCity: string;
  notes: string;
  items: DemoOrderItem[];
  subtotal: number;
  status: DemoOrderStatus;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  size: SuitSize;
  quantity: number;
}

export interface SiteContent {
  brandName: string;
  announcementEnabled: boolean;
  announcementText: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageUrl: string;
  craftsmanshipEyebrow: string;
  craftsmanshipHeadline: string;
  craftsmanshipBody: string;
  atelierAddress: string;
  atelierHours: string;
  conciergeEmail: string;
  conciergePhone: string;
  lowStockThreshold: number;
}

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface StoreState {
  collections: Collection[];
  products: Product[];
  inquiries: Inquiry[];
  orders: DemoOrder[];
  siteContent: SiteContent;
  adminCredentials: AdminCredentials;
}
