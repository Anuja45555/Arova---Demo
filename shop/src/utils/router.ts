import type { AppView } from '../types/store';

export function parseRouteFromLocation(pathname: string, search = ''): AppView {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const sub = params.get('sub') ?? undefined;

  if (clean === '/' || clean === '/home') {
    return { page: 'home' };
  }
  if (clean === '/shop') {
    return { page: 'shop' };
  }
  if (clean === '/men') {
    return { page: 'men', subCategory: sub };
  }
  if (clean === '/women') {
    return { page: 'women', subCategory: sub };
  }
  if (clean === '/kids') {
    return { page: 'kids', subCategory: sub };
  }
  if (clean === '/new') {
    return { page: 'new' };
  }
  if (clean === '/sale') {
    return { page: 'sale' };
  }
  if (clean === '/search') {
    return { page: 'search', query: params.get('q') ?? '' };
  }
  if (clean === '/wishlist') {
    return { page: 'wishlist' };
  }
  if (clean === '/cart') {
    return { page: 'cart' };
  }
  if (clean === '/checkout') {
    return { page: 'checkout' };
  }
  if (clean === '/contact') {
    return { page: 'contact' };
  }
  if (clean.startsWith('/product')) {
    const seg = clean.slice('/product'.length).replace(/^\/+/, '');
    const idFromQuery = params.get('id') ?? '';
    const productId = seg || idFromQuery;
    if (productId) {
      return { page: 'product', productId };
    }
    return { page: 'shop' };
  }

  return { page: 'home' };
}

export function buildPathFromView(view: AppView): string {
  switch (view.page) {
    case 'home':
      return '/home';
    case 'shop':
      return '/shop';
    case 'men':
      return view.subCategory ? `/men?sub=${encodeURIComponent(view.subCategory)}` : '/men';
    case 'women':
      return view.subCategory ? `/women?sub=${encodeURIComponent(view.subCategory)}` : '/women';
    case 'kids':
      return view.subCategory ? `/kids?sub=${encodeURIComponent(view.subCategory)}` : '/kids';
    case 'new':
      return '/new';
    case 'sale':
      return '/sale';
    case 'product':
      return `/product/${encodeURIComponent(view.productId)}`;
    case 'search':
      return view.query.trim()
        ? `/search?q=${encodeURIComponent(view.query.trim())}`
        : '/search';
    case 'wishlist':
      return '/wishlist';
    case 'cart':
      return '/cart';
    case 'checkout':
      return '/checkout';
    case 'order-confirmed':
      return '/checkout';
    case 'contact':
      return '/contact';
  }
}
