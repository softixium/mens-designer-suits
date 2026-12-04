import { StoreState } from '../types/store';

export const STUDIO_IMAGE_PRESETS = [
  {
    label: 'Midnight Black Formal Tuxedo',
    url: '/src/assets/images/suit_midnight_tuxedo_1796398166741.jpg',
  },
  {
    label: 'Charcoal Pinstripe Double-Breasted',
    url: '/src/assets/images/suit_charcoal_double_1796398167052.jpg',
  },
  {
    label: 'Deep Navy Herringbone Two-Piece',
    url: '/src/assets/images/suit_navy_herringbone_1796398167527.jpg',
  },
  {
    label: 'Warm Sand Summer Suit',
    url: '/src/assets/images/suit_sand_linen_1796398169292.jpg',
  },
  {
    label: 'Espresso Brown Three-Piece Suit',
    url: '/src/assets/images/suit_espresso_flannel_1796398168239.jpg',
  },
  {
    label: 'Showroom Hero Photo',
    url: '/src/assets/images/hero_atelier_suit_1796398166289.jpg',
  },
] as const;

const envUsername =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_EMAIL
    ? String(import.meta.env.VITE_ADMIN_EMAIL)
    : 'admin';

const envPassword =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_PASSWORD
    ? String(import.meta.env.VITE_ADMIN_PASSWORD)
    : 'admin123';

export function createSeedState(): StoreState {
  return {
    collections: [
      {
        id: 'col-sartorial',
        name: 'Business & Office',
        slug: 'business-office',
        season: 'Everyday Classics',
        description: 'Smart wool suits made for office wear, meetings, and daily comfort.',
        featured: true,
        sortOrder: 1,
      },
      {
        id: 'col-evening',
        name: 'Wedding & Formal',
        slug: 'wedding-formal',
        season: 'Evening Collection',
        description: 'Sharp black-tie tuxedos and formal suits for weddings, receptions, and special events.',
        featured: true,
        sortOrder: 2,
      },
      {
        id: 'col-seasonal',
        name: 'Summer & Winter Edit',
        slug: 'summer-winter-edit',
        season: 'Seasonal Wear',
        description: 'Light wool-linen suits for warm weather and soft winter flannel three-piece suits.',
        featured: true,
        sortOrder: 3,
      },
    ],
    products: [
      {
        id: 'prod-charcoal-db',
        sku: 'YBN-SB-0104',
        name: 'Charcoal Chalk-Stripe Double-Breasted Suit',
        collectionId: 'col-sartorial',
        price: 2450,
        fabric: '100% Pure Fine Merino Wool',
        mill: 'Italian Woven Fabric',
        fit: 'Tailored Slim Fit',
        construction: 'Full-Canvas Soft Chest',
        colorway: 'Charcoal Grey',
        description:
          'A sharp double-breasted charcoal grey suit with subtle pinstripes. Designed for business meetings, formal dinners, and a clean upright look.',
        details: [
          '100% soft fine wool that resists creasing',
          'Strong yet comfortable inner chest canvas',
          'Natural dark horn buttons with working sleeve cuffs',
          'Matching pleated trousers with adjustable waist tabs',
        ],
        imageUrl: '/src/assets/images/suit_charcoal_double_1796398167052.jpg',
        featured: true,
        active: true,
        inventory: { '46': 3, '48': 5, '50': 4, '52': 4, '54': 3, '56': 3 },
        updatedAt: '2026-11-18T10:00:00Z',
      },
      {
        id: 'prod-midnight-tux',
        sku: 'YBN-EV-0201',
        name: 'Midnight Black Peak-Lapel Tuxedo',
        collectionId: 'col-evening',
        price: 2890,
        fabric: 'Formal Wool & Pure Silk Lapels',
        mill: 'English & Italian Mills',
        fit: 'Sharp Evening Fit',
        construction: 'Full-Canvas Hand-Finished',
        colorway: 'Midnight Black',
        description:
          'Made for weddings, walima receptions, and black-tie dinners. Features smooth silk lapels and clean matching trousers.',
        details: [
          'Rich black formal wool that holds its shape all night',
          'Smooth pure silk peak lapels and neat pockets',
          'Silk-covered front button with breathable inner lining',
          'High-rise formal trousers with silk side stripe',
        ],
        imageUrl: '/src/assets/images/suit_midnight_tuxedo_1796398166741.jpg',
        featured: true,
        active: true,
        inventory: { '46': 2, '48': 4, '50': 3, '52': 1, '54': 0, '56': 1 },
        updatedAt: '2026-11-20T14:30:00Z',
      },
      {
        id: 'prod-navy-herringbone',
        sku: 'YBN-SB-0108',
        name: 'Deep Navy Herringbone Two-Piece Suit',
        collectionId: 'col-sartorial',
        price: 2180,
        fabric: '100% Super 140s Fine Wool',
        mill: 'Loro Piana, Italy',
        fit: 'Modern Classic Fit',
        construction: 'Soft Shoulder Full-Canvas',
        colorway: 'Deep Navy Blue',
        description:
          'Our most popular everyday navy blue suit with a fine textured weave. Comfortable for travel, office days, and family events.',
        details: [
          '100% breathable Italian wool for year-round wear',
          'Light, comfortable shoulder padding',
          'Hand-stitched collar and classic two-button front',
          'Flat-front tailored trousers with clean finish',
        ],
        imageUrl: '/src/assets/images/suit_navy_herringbone_1796398167527.jpg',
        featured: true,
        active: true,
        inventory: { '46': 4, '48': 6, '50': 5, '52': 4, '54': 3, '56': 3 },
        updatedAt: '2026-11-22T09:15:00Z',
      },
      {
        id: 'prod-sand-linen',
        sku: 'YBN-SH-0302',
        name: 'Warm Sand Summer Wool-Linen Suit',
        collectionId: 'col-seasonal',
        price: 2050,
        fabric: '50% Wool, 30% Silk, 20% Linen',
        mill: 'Italian Summer Weave',
        fit: 'Relaxed Tailored Fit',
        construction: 'Light Half-Lined Jacket',
        colorway: 'Warm Sand',
        description:
          'A cool, airy suit made from wool, silk, and linen—ideal for daytime events, summer weddings, and warm weather.',
        details: [
          'Lightweight breathable fabric that stays cool in heat',
          'Easy-to-wear patch pockets and light horn buttons',
          'Half-lined inside for extra airflow',
          'Comfortable pleated trousers with relaxed drape',
        ],
        imageUrl: '/src/assets/images/suit_sand_linen_1796398169292.jpg',
        featured: true,
        active: true,
        inventory: { '46': 2, '48': 3, '50': 2, '52': 2, '54': 1, '56': 0 },
        updatedAt: '2026-11-25T16:40:00Z',
      },
      {
        id: 'prod-espresso-flannel',
        sku: 'YBN-SH-0309',
        name: 'Espresso Brown Three-Piece Flannel Suit',
        collectionId: 'col-seasonal',
        price: 2790,
        fabric: '90% Virgin Wool, 10% Cashmere',
        mill: 'Carlo Barbera, Italy',
        fit: 'Structured Classic Fit',
        construction: 'Full-Canvas with Waistcoat',
        colorway: 'Espresso Brown',
        description:
          'Soft brushed wool-cashmere three-piece suit with a matching five-button waistcoat. Warm, rich, and distinguished for winter events.',
        details: [
          'Warm brushed wool-cashmere fabric with soft feel',
          'Includes matching five-button waistcoat (vest)',
          'Genuine dark horn buttons and fine trim',
          'Tailored winter trousers with neat turn-up cuffs',
        ],
        imageUrl: '/src/assets/images/suit_espresso_flannel_1796398168239.jpg',
        featured: true,
        active: true,
        inventory: { '46': 1, '48': 2, '50': 3, '52': 2, '54': 1, '56': 1 },
        updatedAt: '2026-11-29T11:20:00Z',
      },
    ],
    inquiries: [
      {
        id: 'inq-101',
        customerName: 'Usman Tariq',
        email: 'usman.t@example.com',
        phone: '+92 300 555 0184',
        serviceType: 'Private Fitting',
        preferredDate: '2026-12-12',
        productInterest: 'Charcoal Chalk-Stripe Double-Breasted Suit',
        message: 'I want to book a fitting for two suits in size 40 (EU 50) for upcoming corporate meetings.',
        status: 'new',
        adminNotes: 'Keep size 50 and 52 ready before client arrives.',
        createdAt: '2026-12-02T15:10:00Z',
      },
      {
        id: 'inq-102',
        customerName: 'Bilal Ahmed',
        email: 'bilal.a@example.com',
        phone: '+92 321 555 0921',
        serviceType: 'Made-to-Measure',
        preferredDate: '2026-12-15',
        productInterest: 'Midnight Black Peak-Lapel Tuxedo',
        message: 'Looking for a black tuxedo for a family wedding reception next month. Need sleeve alteration.',
        status: 'scheduled',
        adminNotes: 'Master tailor booked for 2:00 PM fitting.',
        createdAt: '2026-12-01T11:25:00Z',
      },
      {
        id: 'inq-103',
        customerName: 'Hamza Sheikh',
        email: 'hamza.s@example.com',
        phone: '+92 333 555 0410',
        serviceType: 'Wardrobe Consultation',
        preferredDate: '2026-12-19',
        productInterest: 'Summer & Winter Edit',
        message: 'Need advice on choosing 3 suits for office and winter formal events.',
        status: 'contacted',
        adminNotes: 'Shared fabric photos on WhatsApp and email.',
        createdAt: '2026-11-28T09:45:00Z',
      },
    ],
    orders: [
      {
        id: 'ord-501',
        orderNumber: 'YBN-2026-1041',
        customerName: 'Faisal Mahmood',
        email: 'faisal.m@example.com',
        phone: '+92 301 555 0142',
        shippingCity: 'Lahore',
        notes: 'Please include wooden hanger and travel suit cover.',
        items: [
          {
            productId: 'prod-navy-herringbone',
            sku: 'YBN-SB-0108',
            productName: 'Deep Navy Herringbone Two-Piece Suit',
            size: '50',
            quantity: 1,
            unitPrice: 2180,
          },
        ],
        subtotal: 2180,
        status: 'preparing',
        createdAt: '2026-12-03T13:15:00Z',
      },
    ],
    siteContent: {
      brandName: 'YOUR BRAND NAME',
      announcementEnabled: true,
      announcementText: 'New Collection Available — Free Sleeve & Trouser Alterations Included',
      heroEyebrow: 'Luxury Ready-to-Wear Menswear',
      heroHeadline: 'Fine tailored suits for every occasion',
      heroSubheadline:
        'Ready-to-wear designer suits crafted from pure Italian wool, cashmere, and formal fabrics—finished for a sharp, comfortable fit.',
      heroPrimaryCta: 'Shop Suits',
      heroSecondaryCta: 'Book a Fitting',
      heroImageUrl: '/src/assets/images/hero_atelier_suit_1796398166289.jpg',
      craftsmanshipEyebrow: 'How Our Suits Are Made',
      craftsmanshipHeadline: 'Clean tailoring and all-day comfort in every jacket',
      craftsmanshipBody:
        'Every suit is made with soft inner chest canvas, neat hand-finished stitching, genuine horn buttons, and breathable lining. You get the look and comfort of custom tailoring without waiting months.',
      atelierAddress: '742 Main Boulevard, Suite 4B — Flagship Showroom',
      atelierHours: 'Monday – Saturday, 11:00 AM – 9:00 PM',
      conciergeEmail: 'info@yourbrand.demo',
      conciergePhone: '+92 300 555 0190',
      lowStockThreshold: 2,
    },
    adminCredentials: {
      email: envUsername,
      password: envPassword,
    },
  };
}
