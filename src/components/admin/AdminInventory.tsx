import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Collection, Product, SUIT_SIZES, SuitSize } from '../../types/store';
import {
  getProductStockStatus,
  getStockStatus,
  getTotalStock,
} from '../../utils/storeLogic';

interface AdminInventoryProps {
  products: Product[];
  collections: Collection[];
  lowStockThreshold: number;
  onUpdateSizeStock: (productId: string, size: SuitSize, quantity: number) => void;
}

export const AdminInventory: React.FC<AdminInventoryProps> = ({
  products,
  collections,
  lowStockThreshold,
  onUpdateSizeStock,
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'out'>('all');
  const [filterCollection, setFilterCollection] = useState<string>('all');

  const filtered = products.filter((p) => {
    if (filterCollection !== 'all' && p.collectionId !== filterCollection) return false;
    const status = getProductStockStatus(p, lowStockThreshold);
    if (filterStatus === 'low') return status === 'low_stock' || status === 'out_of_stock';
    if (filterStatus === 'out') return status === 'out_of_stock';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413]">Stock by Size</h2>
          <p className="text-xs text-[#5C5A55] mt-1">
            Update available pieces for each size. Changes appear on the website right away.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1 p-1 bg-neutral-200/70">
            <button
              type="button"
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 font-medium cursor-pointer ${
                filterStatus === 'all' ? 'bg-white text-[#141413]' : 'text-[#5C5A55]'
              }`}
            >
              All SKUs
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('low')}
              className={`px-3 py-1.5 font-medium cursor-pointer ${
                filterStatus === 'low' ? 'bg-white text-[#141413]' : 'text-[#5C5A55]'
              }`}
            >
              Low / Sold Out
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('out')}
              className={`px-3 py-1.5 font-medium cursor-pointer ${
                filterStatus === 'out' ? 'bg-white text-[#141413]' : 'text-[#5C5A55]'
              }`}
            >
              Out of Stock
            </button>
          </div>

          <label htmlFor="inv-collection-filter" className="sr-only">
            Filter inventory by collection
          </label>
          <select
            id="inv-collection-filter"
            value={filterCollection}
            onChange={(e) => setFilterCollection(e.target.value)}
            className="px-3 py-2 bg-white border border-neutral-300 text-xs"
          >
            <option value="all">All Collections</option>
            {collections.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-[#5C5A55]">
              <th className="py-3 px-4 font-medium">Suit &amp; SKU</th>
              {SUIT_SIZES.map((size) => (
                <th key={size} className="py-3 px-3 font-medium text-center tabular-nums">
                  EU {size}
                </th>
              ))}
              <th className="py-3 px-4 font-medium text-right">Total</th>
              <th className="py-3 px-4 font-medium">State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 px-4 text-center text-[#5C5A55]">
                  No suits match this stock filter.
                </td>
              </tr>
            ) : (
              filtered.map((product) => {
                const total = getTotalStock(product.inventory);
                const overallStatus = getProductStockStatus(product, lowStockThreshold);

                return (
                  <tr key={product.id} className="hover:bg-neutral-50/70">
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#141413] max-w-[220px] truncate">
                        {product.name}
                      </p>
                      <p className="font-mono text-[#5C5A55] tabular-nums mt-0.5">
                        {product.sku}
                      </p>
                    </td>

                    {SUIT_SIZES.map((size) => {
                      const qty = product.inventory[size] ?? 0;
                      const slotStatus = getStockStatus(qty, lowStockThreshold);
                      return (
                        <td key={size} className="py-3.5 px-2 text-center">
                          <div className="inline-flex items-center border border-neutral-300 bg-white">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name} EU ${size}`}
                              disabled={qty <= 0}
                              onClick={() => onUpdateSizeStock(product.id, size, qty - 1)}
                              className="p-1 text-[#5C5A55] hover:text-[#141413] disabled:opacity-30 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <input
                              type="number"
                              min={0}
                              aria-label={`${product.name} EU ${size} stock`}
                              value={qty}
                              onChange={(e) =>
                                onUpdateSizeStock(
                                  product.id,
                                  size,
                                  Math.max(0, Number(e.target.value))
                                )
                              }
                              className={`w-10 text-center py-1 tabular-nums font-medium focus:outline-none ${
                                slotStatus === 'out_of_stock'
                                  ? 'text-[#B91C1C] bg-[#FEF2F2]'
                                  : slotStatus === 'low_stock'
                                    ? 'text-[#9A5B13] bg-[#FFFBEB]'
                                    : 'text-[#141413]'
                              }`}
                            />
                            <button
                              type="button"
                              aria-label={`Increase ${product.name} EU ${size}`}
                              onClick={() => onUpdateSizeStock(product.id, size, qty + 1)}
                              className="p-1 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      );
                    })}

                    <td className="py-3.5 px-4 text-right font-bold tabular-nums text-[#141413]">
                      {total}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`font-medium ${
                          overallStatus === 'out_of_stock'
                            ? 'text-[#B91C1C]'
                            : overallStatus === 'low_stock'
                              ? 'text-[#9A5B13]'
                              : 'text-[#166534]'
                        }`}
                      >
                        {overallStatus === 'out_of_stock'
                          ? 'Out of Stock'
                          : overallStatus === 'low_stock'
                            ? 'Low Stock'
                            : 'In Stock'}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
