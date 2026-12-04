import React, { useState } from 'react';
import { Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { STUDIO_IMAGE_PRESETS } from '../../data/seedData';
import { Collection, Product, SUIT_SIZES, SizeInventory } from '../../types/store';
import { compressImageFileToDataUrl } from '../../utils/storage';
import { formatCurrency, getTotalStock } from '../../utils/storeLogic';
import { ResilientImage } from '../ResilientImage';

interface AdminProductsProps {
  products: Product[];
  collections: Collection[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

const emptyInventory = (): SizeInventory => ({
  '46': 2,
  '48': 3,
  '50': 4,
  '52': 3,
  '54': 2,
  '56': 1,
});

export const AdminProducts: React.FC<AdminProductsProps> = ({
  products,
  collections,
  onSaveProduct,
  onDeleteProduct,
}) => {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [detailsText, setDetailsText] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [formError, setFormError] = useState('');

  const collectionMap = new Map(collections.map((c) => [c.id, c.name]));

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q)
    );
  });

  const openNewProduct = () => {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      sku: `YBN-${String(products.length + 101).padStart(4, '0')}`,
      name: '',
      collectionId: collections[0]?.id ?? 'col-sartorial',
      price: 2250,
      fabric: 'Pure Wool',
      mill: 'Italian Mill',
      fit: 'Tailored Fit',
      construction: 'Full-Canvas Stitching',
      colorway: 'Dark Navy',
      description: '',
      details: ['100% Virgin Italian Wool', 'Hand-finished buttons', 'Breathable soft lining'],
      imageUrl: STUDIO_IMAGE_PRESETS[0].url,
      featured: true,
      active: true,
      inventory: emptyInventory(),
      updatedAt: new Date().toISOString(),
    };
    setDetailsText(newProd.details.join('\n'));
    setUploadError('');
    setFormError('');
    setEditing(newProd);
  };

  const openEditProduct = (product: Product) => {
    setEditing({ ...product, inventory: { ...product.inventory } });
    setDetailsText(product.details.join('\n'));
    setUploadError('');
    setFormError('');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadError('');
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setEditing({ ...editing, imageUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to process image.');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setFormError('');

    if (!editing.name.trim() || !editing.sku.trim() || editing.price <= 0) {
      setFormError('Suit name, SKU, and a positive price are required.');
      return;
    }

    const details = detailsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onSaveProduct({
      ...editing,
      name: editing.name.trim(),
      sku: editing.sku.trim(),
      details,
      updatedAt: new Date().toISOString(),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413]">Manage Suits</h2>
          <p className="text-xs text-[#5C5A55] mt-1">
            Add new suits, edit prices, upload photos, or hide suits from the website.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewProduct}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add New Suit</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search
          className="w-4 h-4 text-[#5C5A55] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Filter products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by suit name, SKU, or fabric..."
          className="w-full pl-9 pr-4 py-2 bg-white border border-neutral-200 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
        />
      </div>

      {/* Product Table */}
      <div className="bg-white border border-neutral-200 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-[#5C5A55]">
              <th className="py-3 px-4 font-medium">Suit</th>
              <th className="py-3 px-4 font-medium">Code</th>
              <th className="py-3 px-4 font-medium">Collection</th>
              <th className="py-3 px-4 font-medium text-right">Price</th>
              <th className="py-3 px-4 font-medium text-right">Stock</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 px-4 text-center text-[#5C5A55]">
                  No suits found matching your search.
                </td>
              </tr>
            ) : (
              filtered.map((product) => {
                const totalStock = getTotalStock(product.inventory);
                return (
                  <tr key={product.id} className="hover:bg-neutral-50/75">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-12 bg-[#EFECE6] shrink-0 overflow-hidden border border-neutral-200">
                          <ResilientImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            fallbackLabel={product.name}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-[#141413] truncate max-w-[260px]">
                            {product.name}
                          </p>
                          <p className="text-[#5C5A55] truncate max-w-[260px]">
                            {product.colorway} · {product.fabric}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-[#5C5A55]">
                      {product.sku}
                    </td>
                    <td className="py-3 px-4 text-[#141413]">
                      {collectionMap.get(product.collectionId) ?? 'Unassigned'}
                    </td>
                    <td className="py-3 px-4 text-right font-medium tabular-nums text-[#141413]">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-[#141413]">
                      {totalStock} units
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`font-medium ${
                          product.active ? 'text-[#166534]' : 'text-[#5C5A55]'
                        }`}
                      >
                        {product.active ? 'Published' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {confirmDeleteId === product.id ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProduct(product.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2 py-1 bg-[#B91C1C] text-white text-[11px] font-medium cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 border border-neutral-300 text-[#141413] text-[11px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={`Edit ${product.name}`}
                            onClick={() => openEditProduct(product)}
                            className="p-1.5 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${product.name}`}
                            onClick={() => setConfirmDeleteId(product.id)}
                            className="p-1.5 text-[#5C5A55] hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Product Editor Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-editor-title"
          className="fixed inset-0 z-50 bg-[#141413]/55 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditing(null)}
        >
          <div
            className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-neutral-300 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200">
              <h3 id="product-editor-title" className="text-lg font-bold text-[#141413]">
                {products.some((p) => p.id === editing.id) ? 'Edit Suit' : 'Add New Suit'}
              </h3>
              <button
                type="button"
                aria-label="Close product editor"
                onClick={() => setEditing(null)}
                className="p-1.5 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {formError && (
                <p role="alert" className="text-xs text-[#B91C1C] bg-[#FEE2E2] px-3 py-2">
                  {formError}
                </p>
              )}

              {/* Image Upload & Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 p-4 bg-neutral-50 border border-neutral-200">
                <div className="sm:col-span-4">
                  <div className="aspect-[3/4] bg-[#EFECE6] border border-neutral-200 overflow-hidden">
                    <ResilientImage
                      src={editing.imageUrl}
                      alt={editing.name || 'Suit preview'}
                      className="w-full h-full object-cover"
                      fallbackLabel="Garment Preview"
                    />
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-3 text-xs">
                  <div>
                    <p className="font-medium text-[#141413] mb-1">
                      Upload Suit Photo
                    </p>
                    <p className="text-[#5C5A55] mb-2">
                      Upload a photo from your computer, paste a link, or choose a demo photo below.
                    </p>
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#141413] text-[#F7F5F2] font-medium cursor-pointer hover:bg-[#2B2A27]">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                    {uploadError && (
                      <p className="text-[#B91C1C] mt-1.5">{uploadError}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="prod-img-url" className="block text-[#5C5A55] mb-1">
                      Image URL
                    </label>
                    <input
                      id="prod-img-url"
                      type="text"
                      value={editing.imageUrl}
                      onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-neutral-300 text-xs"
                    />
                  </div>

                  <div>
                    <label htmlFor="prod-img-preset" className="block text-[#5C5A55] mb-1">
                      Studio Preset Gallery
                    </label>
                    <select
                      id="prod-img-preset"
                      value={
                        STUDIO_IMAGE_PRESETS.some((p) => p.url === editing.imageUrl)
                          ? editing.imageUrl
                          : ''
                      }
                      onChange={(e) => {
                        if (e.target.value) {
                          setEditing({ ...editing, imageUrl: e.target.value });
                        }
                      }}
                      className="w-full px-3 py-2 bg-white border border-neutral-300 text-xs"
                    >
                      <option value="">Custom / Uploaded Image</option>
                      {STUDIO_IMAGE_PRESETS.map((preset) => (
                        <option key={preset.url} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Core Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label htmlFor="prod-name" className="block text-[#5C5A55] mb-1">
                    Suit Title *
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    placeholder="Classic Charcoal Two-Piece Suit"
                    className="w-full px-3 py-2 border border-neutral-300 text-sm text-[#141413]"
                  />
                </div>

                <div>
                  <label htmlFor="prod-sku" className="block text-[#5C5A55] mb-1">
                    SKU *
                  </label>
                  <input
                    id="prod-sku"
                    type="text"
                    value={editing.sku}
                    onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-mono text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-price" className="block text-[#5C5A55] mb-1">
                    Price (USD) *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={1}
                    value={editing.price}
                    onChange={(e) =>
                      setEditing({ ...editing, price: Math.max(0, Number(e.target.value)) })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 tabular-nums text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-col" className="block text-[#5C5A55] mb-1">
                    Collection
                  </label>
                  <select
                    id="prod-col"
                    value={editing.collectionId}
                    onChange={(e) => setEditing({ ...editing, collectionId: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  >
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-colorway" className="block text-[#5C5A55] mb-1">
                    Colorway
                  </label>
                  <input
                    id="prod-colorway"
                    type="text"
                    value={editing.colorway}
                    onChange={(e) => setEditing({ ...editing, colorway: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-fabric" className="block text-[#5C5A55] mb-1">
                    Cloth Composition
                  </label>
                  <input
                    id="prod-fabric"
                    type="text"
                    value={editing.fabric}
                    onChange={(e) => setEditing({ ...editing, fabric: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-mill" className="block text-[#5C5A55] mb-1">
                    Mill / Weaver
                  </label>
                  <input
                    id="prod-mill"
                    type="text"
                    value={editing.mill}
                    onChange={(e) => setEditing({ ...editing, mill: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-fit" className="block text-[#5C5A55] mb-1">
                    Fit Silhouette
                  </label>
                  <input
                    id="prod-fit"
                    type="text"
                    value={editing.fit}
                    onChange={(e) => setEditing({ ...editing, fit: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="prod-construction" className="block text-[#5C5A55] mb-1">
                    Construction
                  </label>
                  <input
                    id="prod-construction"
                    type="text"
                    value={editing.construction}
                    onChange={(e) => setEditing({ ...editing, construction: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="prod-desc" className="block text-[#5C5A55] mb-1">
                    Suit Description
                  </label>
                  <textarea
                    id="prod-desc"
                    rows={3}
                    value={editing.description}
                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="prod-details" className="block text-[#5C5A55] mb-1">
                    Key Features (one per line)
                  </label>
                  <textarea
                    id="prod-details"
                    rows={3}
                    value={detailsText}
                    onChange={(e) => setDetailsText(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 text-xs"
                  />
                </div>
              </div>

              {/* Per-Size Initial Inventory */}
              <div>
                <p className="text-xs font-medium text-[#141413] mb-2">
                  Stock by Size (EU Sizing)
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {SUIT_SIZES.map((size) => (
                    <div key={size}>
                      <label
                        htmlFor={`edit-inv-${size}`}
                        className="block text-[11px] text-[#5C5A55] mb-1 tabular-nums"
                      >
                        EU {size}
                      </label>
                      <input
                        id={`edit-inv-${size}`}
                        type="number"
                        min={0}
                        value={editing.inventory[size]}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            inventory: {
                              ...editing.inventory,
                              [size]: Math.max(0, Number(e.target.value)),
                            },
                          })
                        }
                        className="w-full px-2.5 py-1.5 border border-neutral-300 text-xs tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Visibility Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.active}
                    onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                  />
                  <span>Show on Storefront</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  />
                  <span>Show in Featured Suits</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 border border-neutral-300 text-xs font-medium text-[#141413] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer"
                >
                  Save Suit Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
