import { useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import type { Category, Product } from '../types/store';
import {
  filterProducts,
  formatRs,
  getProductStatus,
} from '../utils/storeLogic';
import { ProductThumbnail } from './ProductThumbnail';
import { ProductStatusIndicator } from './StatusIndicator';

interface ProductsViewProps {
  products: Product[];
  categories: Category[];
  onAddNew: () => void;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export function ProductsView({
  products,
  categories,
  onAddNew,
  onEdit,
  onDelete,
}: ProductsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = filterProducts(products, searchQuery, categoryFilter);

  return (
    <div className="space-y-5">
      {/* Top Action Bar: Search + Category Filter + Add New Product */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name, category, colour..."
              aria-label="Search products"
              className="w-full h-10 pl-10 pr-3.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>

          <div className="inline-flex h-10 items-center gap-1 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto">
            {['All', ...categories.map((c) => c.name)].map((catName) => {
              const active = categoryFilter === catName;
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => setCategoryFilter(catName)}
                  className={`h-8 px-3 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111113]'
                  }`}
                >
                  {catName}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onAddNew}
          className="inline-flex h-10 items-center justify-center gap-2 px-4 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-sm font-semibold text-[#111113]">
              No matching products found
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Try clearing your search filter or add a new garment to the catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('All');
              }}
              className="mt-4 px-3.5 py-2 text-xs font-medium text-purple-700 border border-purple-200 rounded-lg hover:bg-purple-50 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/70 text-xs font-medium text-zinc-500">
                  <th className="py-3 px-5 whitespace-nowrap">Product</th>
                  <th className="py-3 px-4 whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">Price</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">Stock</th>
                  <th className="py-3 px-4 whitespace-nowrap">Status</th>
                  <th className="py-3 px-5 whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filtered.map((product) => {
                  const status = getProductStatus(product.stock);
                  const isConfirming = confirmDeleteId === product.id;

                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-zinc-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3 min-w-[210px]">
                          <ProductThumbnail product={product} size="md" />
                          <div className="min-w-0">
                            <p className="font-medium text-[#111113] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-zinc-500 truncate">
                              {product.colour} · {product.fit} · {product.sizes.join('/')}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-zinc-600 whitespace-nowrap">
                        {product.category}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <span className="font-mono-num font-medium text-[#111113]">
                          {formatRs(product.price)}
                        </span>
                        {product.oldPrice && (
                          <span className="block font-mono-num text-xs text-zinc-400 line-through">
                            {formatRs(product.oldPrice)}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-num text-[#111113] whitespace-nowrap">
                        {product.stock}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <ProductStatusIndicator status={status} />
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onDelete(product.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-md cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1.5 text-xs font-medium text-zinc-600 bg-zinc-100 hover:bg-zinc-200 rounded-md cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEdit(product)}
                              aria-label={`Edit ${product.name}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:text-purple-700 hover:bg-purple-50 border border-zinc-200 rounded-md transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(product.id)}
                              aria-label={`Delete ${product.name}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50 border border-zinc-200 rounded-md transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
