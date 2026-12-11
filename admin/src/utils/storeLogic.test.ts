import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CATEGORIES,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/seedData';
import {
  computeDashboardMetrics,
  countOrderItems,
  countProductsInCategory,
  filterOrders,
  filterProducts,
  formatRs,
  getLowStockProducts,
  getProductStatus,
  validateAdminLogin,
  validateCategoryName,
} from './storeLogic';

test('validateAdminLogin enforces admin@shop.com / admin123', () => {
  assert.equal(validateAdminLogin('admin@shop.com', 'admin123').valid, true);
  assert.equal(validateAdminLogin(' ADMIN@SHOP.COM ', 'admin123').valid, true);
  assert.equal(validateAdminLogin('', 'admin123').valid, false);
  assert.equal(validateAdminLogin('admin@shop.com', 'wrong').valid, false);
});

test('formatRs formats Sri Lankan Rupee amounts cleanly', () => {
  assert.equal(formatRs(245000), 'Rs. 245,000');
  assert.equal(formatRs(3450), 'Rs. 3,450');
  assert.equal(formatRs(0), 'Rs. 0');
});

test('computeDashboardMetrics matches initial KPI targets and updates dynamically', () => {
  const initial = computeDashboardMetrics(
    INITIAL_PRODUCTS,
    INITIAL_ORDERS,
    INITIAL_CUSTOMERS
  );
  assert.equal(initial.totalSales, 245000);
  assert.equal(initial.totalOrders, 128);
  assert.equal(initial.totalProducts, 42);
  assert.equal(initial.totalCustomers, 86);

  // Adding a product increments totalProducts
  const afterAdd = computeDashboardMetrics(
    [...INITIAL_PRODUCTS, { ...INITIAL_PRODUCTS[0], id: 'prod-extra' }],
    INITIAL_ORDERS,
    INITIAL_CUSTOMERS
  );
  assert.equal(afterAdd.totalProducts, 43);

  // Cancelling #1001 reduces totalSales by its total (13800)
  const updatedOrders = INITIAL_ORDERS.map((o) =>
    o.id === '#1001' ? { ...o, status: 'Cancelled' as const } : o
  );
  const afterCancel = computeDashboardMetrics(
    INITIAL_PRODUCTS,
    updatedOrders,
    INITIAL_CUSTOMERS
  );
  assert.equal(afterCancel.totalSales, 245000 - 13800);
});

test('getLowStockProducts returns only items with stock < 5 sorted ascending', () => {
  const low = getLowStockProducts(INITIAL_PRODUCTS);
  assert.ok(low.length >= 3);
  for (const item of low) {
    assert.ok(item.stock < 5);
  }
  assert.equal(low[0].stock <= low[1].stock, true);
});

test('getProductStatus classifies stock levels accurately', () => {
  assert.equal(getProductStatus(0), 'Out of Stock');
  assert.equal(getProductStatus(4), 'Low Stock');
  assert.equal(getProductStatus(5), 'Active');
  assert.equal(getProductStatus(24), 'Active');
});

test('filterProducts and filterOrders match search queries and categories', () => {
  assert.equal(filterProducts(INITIAL_PRODUCTS, 'linen').length, 2);
  assert.equal(filterProducts(INITIAL_PRODUCTS, '', 'Women').length, 2);
  assert.equal(filterOrders(INITIAL_ORDERS, '#1001').length, 1);
  assert.equal(filterOrders(INITIAL_ORDERS, '', 'Delivered').length, 3);
});

test('countOrderItems and countProductsInCategory calculate accurate totals', () => {
  assert.equal(countOrderItems(INITIAL_ORDERS[0]), 3);
  assert.equal(countProductsInCategory(INITIAL_PRODUCTS, 'Men'), 3);
});

test('validateCategoryName rejects empty and duplicate names', () => {
  assert.equal(validateCategoryName('', INITIAL_CATEGORIES).valid, false);
  assert.equal(validateCategoryName('men', INITIAL_CATEGORIES).valid, false);
  assert.equal(validateCategoryName('Accessories', INITIAL_CATEGORIES).valid, true);
  assert.equal(
    validateCategoryName('Men', INITIAL_CATEGORIES, 'cat-men').valid,
    true
  );
});
