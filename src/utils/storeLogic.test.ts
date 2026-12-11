import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculateCartTotals,
  calculateDiscountPercent,
  filterProducts,
  formatLKR,
  getRelatedProducts,
  validateCheckoutForm,
  validateNewsletterEmail,
} from './storeLogic';

test('catalog contains 8 products with valid prices, 4 colors, and S-XXL sizes', () => {
  assert.equal(PRODUCTS.length, 8);
  for (const product of PRODUCTS) {
    assert.ok(product.price > 0);
    assert.ok(product.oldPrice >= product.price);
    assert.deepEqual(product.cardSizes, ['S', 'M', 'L', 'XL']);
    assert.deepEqual(product.sizes, ['S', 'M', 'L', 'XL', 'XXL']);
    assert.deepEqual(product.colors, ['Black', 'White', 'Beige', 'Blue']);
  }

  const hoodie = PRODUCTS.find((p) => p.id === 'arova-sage-hoodie');
  assert.ok(hoodie?.colorImages);
  const hoodiePaths = hoodie.colors.map((c) => hoodie.colorImages?.[c]);
  assert.ok(hoodiePaths.every((src) => typeof src === 'string' && src.length > 0));
  assert.equal(new Set(hoodiePaths).size, 4);
});

test('filterProducts filters by gender, price, size, color, wishlist, and search query', () => {
  const menOnly = filterProducts(PRODUCTS, {
    category: 'men',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
  });
  assert.equal(menOnly.length, 4);

  const womenUnder4500 = filterProducts(PRODUCTS, {
    category: 'women',
    priceRange: 'under-4500',
    size: 'XXL',
    color: 'Blue',
    searchQuery: '',
  });
  assert.equal(womenUnder4500.length, 2);

  const wishlistFiltered = filterProducts(PRODUCTS, {
    category: 'all',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
    wishlistOnly: true,
    wishlistIds: ['arova-boxy-tee'],
  });
  assert.equal(wishlistFiltered.length, 1);
  assert.equal(wishlistFiltered[0].id, 'arova-boxy-tee');

  const resortSearch = filterProducts(PRODUCTS, {
    category: 'all',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: 'resort shirt',
  });
  assert.equal(resortSearch.length, 1);
  assert.equal(resortSearch[0].id, 'arova-linen-shirt');
});

test('getRelatedProducts returns 4 distinct products excluding current product', () => {
  const related = getRelatedProducts(PRODUCTS[0], PRODUCTS, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((p) => p.id !== PRODUCTS[0].id));
});

test('calculateCartTotals applies free delivery over Rs. 5,000 and AROVA10 promo code', () => {
  const tee = PRODUCTS[0]; // Rs. 3,450
  const underThreshold = calculateCartTotals(
    [{ product: tee, size: 'M', color: 'White', quantity: 1 }],
    null
  );
  assert.equal(underThreshold.subtotal, 3450);
  assert.equal(underThreshold.deliveryFee, 350);
  assert.equal(underThreshold.qualifiesForFreeDelivery, false);
  assert.equal(underThreshold.amountToFreeDelivery, 1550);
  assert.equal(underThreshold.total, 3800);

  const overThreshold = calculateCartTotals(
    [{ product: tee, size: 'L', color: 'Black', quantity: 2 }],
    null
  );
  assert.equal(overThreshold.subtotal, 6900);
  assert.equal(overThreshold.deliveryFee, 0);
  assert.equal(overThreshold.qualifiesForFreeDelivery, true);
  assert.equal(overThreshold.total, 6900);

  const withPromo = calculateCartTotals(
    [{ product: tee, size: 'L', color: 'Beige', quantity: 2 }],
    'arova10'
  );
  assert.equal(withPromo.discount, 690);
  assert.equal(withPromo.discountedSubtotal, 6210);
  assert.equal(withPromo.deliveryFee, 0);
  assert.equal(withPromo.total, 6210);
});

test('formatLKR and calculateDiscountPercent format values cleanly', () => {
  assert.equal(formatLKR(5000), 'Rs. 5,000');
  assert.equal(calculateDiscountPercent(4450, 8900), 50);
});

test('validateNewsletterEmail and validateCheckoutForm enforce required fields for COD and Bank Transfer', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('style@arova.lk').valid, true);

  const badCheckout = validateCheckoutForm({
    fullName: '',
    phone: '123',
    address: 'abc',
    city: '',
    paymentMethod: 'cod',
    notes: '',
  });
  assert.equal(badCheckout.valid, false);
  assert.ok(badCheckout.errors.fullName);
  assert.ok(badCheckout.errors.phone);

  const goodCheckout = validateCheckoutForm({
    fullName: 'Kavindi Perera',
    phone: '077 456 7890',
    address: 'No. 14 Park Street',
    city: 'Colombo 02',
    paymentMethod: 'bank-transfer',
    notes: 'Call on arrival',
  });
  assert.equal(goodCheckout.valid, true);
});
