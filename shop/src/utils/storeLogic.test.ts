import test from 'node:test';
import assert from 'node:assert/strict';
import { HOME_BEST_SELLER_IDS, PRODUCTS } from '../data/catalog';
import { buildPathFromView, parseRouteFromLocation } from './router';
import {
  calculateCartTotals,
  calculateDiscountPercent,
  filterProducts,
  formatLKR,
  getRelatedProducts,
  validateCheckoutForm,
  validateNewsletterEmail,
} from './storeLogic';

test('catalog contains 22 products (8 Men, 8 Women, 6 Kids) with valid prices, 4 colors, and S-XXL sizes', () => {
  assert.equal(PRODUCTS.length, 22);
  assert.equal(HOME_BEST_SELLER_IDS.length, 8);

  const men = PRODUCTS.filter((p) => p.gender === 'men');
  const women = PRODUCTS.filter((p) => p.gender === 'women');
  const kids = PRODUCTS.filter((p) => p.gender === 'kids');
  assert.equal(men.length, 8);
  assert.equal(women.length, 8);
  assert.equal(kids.length, 6);

  for (const product of PRODUCTS) {
    assert.ok(product.price > 0);
    assert.ok(product.oldPrice >= product.price);
    assert.deepEqual(product.cardSizes, ['S', 'M', 'L', 'XL']);
    assert.deepEqual(product.sizes, ['S', 'M', 'L', 'XL', 'XXL']);
    assert.deepEqual(product.colors, ['Black', 'White', 'Beige', 'Blue']);
    assert.ok(typeof product.image === 'string' && product.image.length > 0);
  }

  const hoodie = PRODUCTS.find((p) => p.id === 'arova-sage-hoodie');
  assert.ok(hoodie?.colorImages);
  const hoodiePaths = hoodie.colors.map((c) => hoodie.colorImages?.[c]);
  assert.ok(hoodiePaths.every((src) => typeof src === 'string' && src.length > 0));
  assert.equal(new Set(hoodiePaths).size, 4);
});

test('router parses and builds paths cleanly for all multi-page routes', () => {
  assert.deepEqual(parseRouteFromLocation('/'), { page: 'home' });
  assert.deepEqual(parseRouteFromLocation('/home'), { page: 'home' });
  assert.deepEqual(parseRouteFromLocation('/shop'), { page: 'shop' });
  assert.deepEqual(parseRouteFromLocation('/men', '?sub=Denim'), {
    page: 'men',
    subCategory: 'Denim',
  });
  assert.deepEqual(parseRouteFromLocation('/women', '?sub=Bridal%20Lehenga'), {
    page: 'women',
    subCategory: 'Bridal Lehenga',
  });
  assert.deepEqual(parseRouteFromLocation('/kids'), { page: 'kids', subCategory: undefined });
  assert.deepEqual(parseRouteFromLocation('/new'), { page: 'new' });
  assert.deepEqual(parseRouteFromLocation('/sale'), { page: 'sale' });
  assert.deepEqual(parseRouteFromLocation('/product/arova-boxy-tee'), {
    page: 'product',
    productId: 'arova-boxy-tee',
  });
  assert.deepEqual(parseRouteFromLocation('/search', '?q=saree'), {
    page: 'search',
    query: 'saree',
  });
  assert.deepEqual(parseRouteFromLocation('/contact'), { page: 'contact' });

  assert.equal(
    buildPathFromView({ page: 'women', subCategory: 'Bridal Lehenga' }),
    '/women?sub=Bridal%20Lehenga'
  );
  assert.equal(buildPathFromView({ page: 'product', productId: 'arova-sage-hoodie' }), '/product/arova-sage-hoodie');
  assert.equal(buildPathFromView({ page: 'search', query: 'saree' }), '/search?q=saree');
});

test('filterProducts filters by gender, subCategory, price, size, color, wishlist, sort, and search query', () => {
  const menOnly = filterProducts(PRODUCTS, {
    category: 'men',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
  });
  assert.equal(menOnly.length, 8);

  const womenBridal = filterProducts(PRODUCTS, {
    category: 'women',
    subCategory: 'Bridal Lehenga',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
  });
  assert.equal(womenBridal.length, 1);
  assert.equal(womenBridal[0].id, 'women-bridal-lehenga');

  const kidsBaby = filterProducts(PRODUCTS, {
    category: 'kids',
    subCategory: 'Baby',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
  });
  assert.equal(kidsBaby.length, 2);

  const priceAsc = filterProducts(PRODUCTS, {
    category: 'all',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: '',
    sortBy: 'price-asc',
  });
  assert.ok(priceAsc[0].price <= priceAsc[1].price);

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

  const sareeSearch = filterProducts(PRODUCTS, {
    category: 'all',
    priceRange: 'all',
    size: 'all',
    color: 'all',
    searchQuery: 'saree',
  });
  assert.equal(sareeSearch.length, 1);
  assert.equal(sareeSearch[0].id, 'women-silk-saree');
});

test('getRelatedProducts returns 4 distinct products excluding current product', () => {
  const related = getRelatedProducts(PRODUCTS[0], PRODUCTS, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((p) => p.id !== PRODUCTS[0].id));
});

test('calculateCartTotals applies free delivery over Rs. 5,000 and AROVA10 promo code', () => {
  const tee = PRODUCTS[0]; // Rs. 1,990
  const underThreshold = calculateCartTotals(
    [{ product: tee, size: 'M', color: 'White', quantity: 1 }],
    null
  );
  assert.equal(underThreshold.subtotal, 1990);
  assert.equal(underThreshold.deliveryFee, 350);
  assert.equal(underThreshold.qualifiesForFreeDelivery, false);
  assert.equal(underThreshold.amountToFreeDelivery, 3010);
  assert.equal(underThreshold.total, 2340);

  const overThreshold = calculateCartTotals(
    [{ product: tee, size: 'L', color: 'Black', quantity: 3 }],
    null
  );
  assert.equal(overThreshold.subtotal, 5970);
  assert.equal(overThreshold.deliveryFee, 0);
  assert.equal(overThreshold.qualifiesForFreeDelivery, true);
  assert.equal(overThreshold.total, 5970);

  const withPromo = calculateCartTotals(
    [{ product: tee, size: 'L', color: 'Beige', quantity: 3 }],
    'arova10'
  );
  assert.equal(withPromo.discount, 597);
  assert.equal(withPromo.discountedSubtotal, 5373);
  assert.equal(withPromo.deliveryFee, 0);
  assert.equal(withPromo.total, 5373);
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
