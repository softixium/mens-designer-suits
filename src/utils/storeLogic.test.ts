import test from 'node:test';
import assert from 'node:assert/strict';
import { createSeedState } from '../data/seedData';
import {
  applyOrderToInventory,
  calculateCartTotals,
  computeDashboardMetrics,
  filterProducts,
  getProductStockStatus,
  getStockStatus,
  getTotalStock,
  validateAdminCredentials,
  validateCartForCheckout,
} from './storeLogic';

test('getTotalStock and getStockStatus calculate thresholds accurately', () => {
  const state = createSeedState();
  const firstProduct = state.products[0];
  assert.equal(getTotalStock(firstProduct.inventory), 22);
  assert.equal(getStockStatus(0, 2), 'out_of_stock');
  assert.equal(getStockStatus(2, 2), 'low_stock');
  assert.equal(getStockStatus(3, 2), 'in_stock');
});

test('getProductStockStatus flags products with low or empty size slots', () => {
  const state = createSeedState();
  const tux = state.products.find((p) => p.id === 'prod-midnight-tux')!;
  assert.equal(getProductStockStatus(tux, 2), 'low_stock');

  const fullyStocked = {
    ...tux,
    inventory: { '46': 5, '48': 5, '50': 5, '52': 5, '54': 5, '56': 5 },
  };
  assert.equal(getProductStockStatus(fullyStocked, 2), 'in_stock');

  const emptySuit = {
    ...tux,
    inventory: { '46': 0, '48': 0, '50': 0, '52': 0, '54': 0, '56': 0 },
  };
  assert.equal(getProductStockStatus(emptySuit, 2), 'out_of_stock');
});

test('filterProducts filters by collection, search query, and sorting', () => {
  const state = createSeedState();
  const evening = filterProducts(state.products, { collectionId: 'col-evening' });
  assert.equal(evening.length, 1);
  assert.equal(evening[0].id, 'prod-midnight-tux');

  const search = filterProducts(state.products, { searchQuery: 'loro piana' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 'prod-navy-herringbone');

  const sortedAsc = filterProducts(state.products, { sortBy: 'price-asc' });
  assert.ok(sortedAsc[0].price <= sortedAsc[1].price);
});

test('cart calculations, validation, and inventory deduction work end-to-end', () => {
  const state = createSeedState();
  const cart = [
    { productId: 'prod-navy-herringbone', size: '50' as const, quantity: 2 },
  ];
  const calc = calculateCartTotals(cart, state.products);
  assert.equal(calc.totalItems, 2);
  assert.equal(calc.subtotal, 4360);

  const validRes = validateCartForCheckout(cart, state.products);
  assert.equal(validRes.valid, true);

  const overCart = [
    { productId: 'prod-midnight-tux', size: '54' as const, quantity: 1 }, // stock is 0
  ];
  const invalidRes = validateCartForCheckout(overCart, state.products);
  assert.equal(invalidRes.valid, false);
  assert.equal(invalidRes.errors.length, 1);

  const nextProducts = applyOrderToInventory(state.products, cart);
  const updatedNavy = nextProducts.find((p) => p.id === 'prod-navy-herringbone')!;
  assert.equal(updatedNavy.inventory['50'], 3); // started at 5, deducted 2
});

test('computeDashboardMetrics summarizes store state accurately', () => {
  const state = createSeedState();
  const metrics = computeDashboardMetrics(state);
  assert.equal(metrics.activeProductsCount, 5);
  assert.equal(metrics.openInquiriesCount, 2); // new + contacted
  assert.equal(metrics.totalOrdersCount, 1);
  assert.equal(metrics.demoOrderRevenue, 2180);
});

test('validateAdminCredentials verifies case-insensitive username/email and exact password', () => {
  const creds = { email: 'admin', password: 'admin123' };
  assert.equal(validateAdminCredentials('ADMIN', 'admin123', creds), true);
  assert.equal(validateAdminCredentials('admin', 'wrong', creds), false);
});
