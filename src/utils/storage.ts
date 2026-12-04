import { createSeedState } from '../data/seedData';
import { CartItem, StoreState } from '../types/store';

const STORE_STORAGE_KEY = 'softixium_yourbrand_suits_demo_v2';
const CART_STORAGE_KEY = 'softixium_yourbrand_suits_cart_v2';
const ADMIN_SESSION_KEY = 'softixium_yourbrand_suits_admin_auth_v2';

export function loadStoreState(): StoreState {
  const seed = createSeedState();
  try {
    const raw = window.localStorage.getItem(STORE_STORAGE_KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as Partial<StoreState>;

    if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.collections)) {
      return seed;
    }

    return {
      collections: parsed.collections,
      products: parsed.products,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : seed.inquiries,
      orders: Array.isArray(parsed.orders) ? parsed.orders : seed.orders,
      siteContent: { ...seed.siteContent, ...(parsed.siteContent ?? {}) },
      adminCredentials: { ...seed.adminCredentials, ...(parsed.adminCredentials ?? {}) },
    };
  } catch {
    return seed;
  }
}

export function saveStoreState(state: StoreState): void {
  try {
    window.localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('LocalStorage quota warning while saving demo store state:', err);
  }
}

export function resetStoreState(): StoreState {
  const seed = createSeedState();
  try {
    window.localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(seed));
    window.localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return seed;
}

export function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // ignore
  }
}

export function loadAdminAuthSession(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function saveAdminAuthSession(authenticated: boolean): void {
  try {
    if (authenticated) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

/**
 * Compresses an uploaded browser image file into a compact JPEG Data URL
 * so temporary browser-stored product images persist smoothly in LocalStorage.
 */
export function compressImageFileToDataUrl(file: File, maxDimension = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
