import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, Trash2, X } from 'lucide-react';
import type {
  Category,
  Product,
  ProductColor,
  ProductFit,
  ProductSize,
} from '../types/store';

interface ProductFormModalProps {
  initialProduct: Product | null;
  categories: Category[];
  onSave: (productData: Omit<Product, 'id'>, existingId?: string) => void;
  onClose: () => void;
}

const ALL_COLOURS: ProductColor[] = ['Black', 'White', 'Beige', 'Blue'];
const ALL_SIZES: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL'];
const ALL_FITS: ProductFit[] = ['Oversized', 'Regular', 'Slim'];

export function ProductFormModal({
  initialProduct,
  categories,
  onSave,
  onClose,
}: ProductFormModalProps) {
  const defaultCategory =
    initialProduct?.category ??
    categories[0]?.name ??
    'Men';

  const [name, setName] = useState(initialProduct?.name ?? '');
  const [category, setCategory] = useState(defaultCategory);
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : ''
  );
  const [oldPrice, setOldPrice] = useState(
    initialProduct?.oldPrice ? String(initialProduct.oldPrice) : ''
  );
  const [colour, setColour] = useState<ProductColor>(
    initialProduct?.colour ?? 'Black'
  );
  const [sizes, setSizes] = useState<ProductSize[]>(
    initialProduct?.sizes ?? ['S', 'M', 'L', 'XL']
  );
  const [stock, setStock] = useState(
    initialProduct ? String(initialProduct.stock) : '10'
  );
  const [material, setMaterial] = useState(
    initialProduct?.material ?? '100% Cotton'
  );
  const [fit, setFit] = useState<ProductFit>(initialProduct?.fit ?? 'Regular');
  const [description, setDescription] = useState(
    initialProduct?.description ?? ''
  );
  const [careInstructions, setCareInstructions] = useState(
    initialProduct?.careInstructions ?? ''
  );
  const [images, setImages] = useState<(string | null)[]>(() => {
    const base = initialProduct?.images ?? [null, null, null, null];
    return [
      base[0] ?? null,
      base[1] ?? null,
      base[2] ?? null,
      base[3] ?? null,
    ];
  });
  const [error, setError] = useState<string | null>(null);

  const handleToggleSize = (size: ProductSize) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleImageUpload = (
    slotIndex: number,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImages((prev) => {
          const next = [...prev];
          next[slotIndex] = reader.result as string;
          return next;
        });
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemoveImage = (slotIndex: number) => {
    setImages((prev) => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);
    const numericOldPrice = oldPrice.trim() ? Number(oldPrice) : undefined;
    const numericStock = Number(stock);

    if (!trimmedName) {
      setError('Product Name is required.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Please enter a valid Price in Rs.');
      return;
    }
    if (
      numericOldPrice !== undefined &&
      (!Number.isFinite(numericOldPrice) || numericOldPrice < 0)
    ) {
      setError('Old Price must be a valid positive number.');
      return;
    }
    if (sizes.length === 0) {
      setError('Select at least one available size.');
      return;
    }
    if (!Number.isFinite(numericStock) || numericStock < 0) {
      setError('Stock Quantity must be 0 or greater.');
      return;
    }

    setError(null);
    onSave(
      {
        name: trimmedName,
        category,
        price: Math.round(numericPrice),
        oldPrice: numericOldPrice ? Math.round(numericOldPrice) : undefined,
        colour,
        sizes,
        stock: Math.round(numericStock),
        material: material.trim() || '100% Cotton',
        fit,
        description: description.trim(),
        careInstructions: careInstructions.trim(),
        images,
        fallbackStyle: initialProduct?.fallbackStyle,
      },
      initialProduct?.id
    );
  };

  const categoryOptions = categories.map((c) => c.name);
  if (category && !categoryOptions.includes(category)) {
    categoryOptions.unshift(category);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="bg-white border border-zinc-200 rounded-xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="product-modal-title"
              className="font-display text-lg font-semibold text-[#111113]"
            >
              {initialProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Enter garment specifications, pricing, inventory, and studio photos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product form"
            className="p-2 text-zinc-400 hover:text-[#111113] rounded-lg hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          id="product-form"
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5"
          noValidate
        >
          {error && (
            <div
              role="alert"
              className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5"
            >
              {error}
            </div>
          )}

          {/* Product Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="prod-name"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Product Name
              </label>
              <input
                id="prod-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Heavyweight Oversized Tee"
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              />
            </div>

            <div>
              <label
                htmlFor="prod-category"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Category
              </label>
              <select
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="prod-price"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Price in Rs.
              </label>
              <input
                id="prod-price"
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="3450"
                className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              />
            </div>

            <div>
              <label
                htmlFor="prod-old-price"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Old Price (Optional)
              </label>
              <input
                id="prod-old-price"
                type="number"
                min="0"
                value={oldPrice}
                onChange={(e) => setOldPrice(e.target.value)}
                placeholder="4200"
                className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              />
            </div>

            <div>
              <label
                htmlFor="prod-stock"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Stock Quantity
              </label>
              <input
                id="prod-stock"
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="24"
                className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              />
            </div>
          </div>

          {/* Colour, Fit, Material */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="prod-colour"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Colour
              </label>
              <select
                id="prod-colour"
                value={colour}
                onChange={(e) => setColour(e.target.value as ProductColor)}
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              >
                {ALL_COLOURS.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="prod-fit"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Fit
              </label>
              <select
                id="prod-fit"
                value={fit}
                onChange={(e) => setFit(e.target.value as ProductFit)}
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              >
                {ALL_FITS.map((fitOption) => (
                  <option key={fitOption} value={fitOption}>
                    {fitOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="prod-material"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Material
              </label>
              <input
                id="prod-material"
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="e.g. 100% Cotton, Denim, Linen"
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
              />
            </div>
          </div>

          {/* Sizes Available */}
          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              Sizes Available
            </span>
            <div className="flex flex-wrap gap-2.5">
              {ALL_SIZES.map((size) => {
                const checked = sizes.includes(size);
                return (
                  <label
                    key={size}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                      checked
                        ? 'bg-purple-50 border-purple-600 text-purple-900'
                        : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleSize(size)}
                      className="accent-[#7C3AED] w-3.5 h-3.5"
                    />
                    <span>{size}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Description & Care Instructions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prod-description"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Description
              </label>
              <textarea
                id="prod-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe silhouette, fabric weight, and finish..."
                className="w-full p-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 resize-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-care"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Care Instructions
              </label>
              <textarea
                id="prod-care"
                rows={3}
                value={careInstructions}
                onChange={(e) => setCareInstructions(e.target.value)}
                placeholder="e.g. Machine wash cold inside out. Hang dry."
                className="w-full p-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 resize-none"
              />
            </div>
          </div>

          {/* 4 Product Image Upload Slots */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-zinc-700">
                Upload Product Images (4 slots)
              </span>
              <span className="text-xs text-zinc-500">
                Slot 1 is used as primary catalog thumbnail
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((imgSrc, slotIndex) => (
                <div
                  key={slotIndex}
                  className="relative aspect-square rounded-lg border border-dashed border-zinc-300 bg-zinc-50 overflow-hidden flex flex-col items-center justify-center group"
                >
                  {imgSrc ? (
                    <>
                      <img
                        src={imgSrc}
                        alt={`Product upload slot ${slotIndex + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(slotIndex)}
                        aria-label={`Remove image ${slotIndex + 1}`}
                        className="absolute top-1.5 right-1.5 p-1.5 rounded-md bg-black/75 text-white hover:bg-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[10px] font-medium text-white">
                        {slotIndex === 0 ? 'Main' : `Image ${slotIndex + 1}`}
                      </span>
                    </>
                  ) : (
                    <label
                      htmlFor={`prod-image-slot-${slotIndex}`}
                      className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-2 text-center cursor-pointer hover:bg-purple-50/60 transition-colors"
                    >
                      <ImagePlus
                        className="w-5 h-5 text-zinc-400 group-hover:text-purple-600"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-zinc-600">
                        {slotIndex === 0 ? 'Main Image' : `Image ${slotIndex + 1}`}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        Click to upload
                      </span>
                      <input
                        id={`prod-image-slot-${slotIndex}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(slotIndex, e)}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="product-form"
            className="px-5 py-2 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-lg transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
