import React from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Collection, Product } from '../types/store';
import { formatCurrency, getProductStockStatus, getTotalStock } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  collections: Collection[];
  products: Product[];
  selectedCollectionId: string;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
  lowStockThreshold: number;
  onSelectCollection: (id: string) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: 'featured' | 'price-asc' | 'price-desc' | 'name-asc') => void;
  onSelectProduct: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  collections,
  products,
  selectedCollectionId,
  searchQuery,
  sortBy,
  lowStockThreshold,
  onSelectCollection,
  onSearchChange,
  onSortChange,
  onSelectProduct,
}) => {
  const collectionMap = new Map(collections.map((c) => [c.id, c]));
  const activeCollection =
    selectedCollectionId !== 'all' ? collectionMap.get(selectedCollectionId) : undefined;

  return (
    <section id="collections" className="py-16 lg:py-20 border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10" id="catalog">
        {/* Editorial Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6238] mb-2">
              {activeCollection ? activeCollection.season : 'Ready-to-Wear Collection'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#141413] text-balance">
              {activeCollection ? activeCollection.name : 'Our Designer Suits'}
            </h2>
            {activeCollection && (
              <p className="text-sm text-[#5C5A55] mt-2 max-w-xl">
                {activeCollection.description}
              </p>
            )}
          </div>

          <p className="text-xs text-[#5C5A55] tabular-nums">
            Showing {products.length} {products.length === 1 ? 'suit' : 'suits'}
          </p>
        </div>

        {/* Filter, Search & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#141413]/10">
          {/* Interactive Collection Filter Tabs */}
          <div
            role="tablist"
            aria-label="Suit collections"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCollectionId === 'all'}
              onClick={() => onSelectCollection('all')}
              className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCollectionId === 'all'
                  ? 'bg-[#141413] text-[#F7F5F2]'
                  : 'bg-[#EFECE6] text-[#5C5A55] hover:text-[#141413]'
              }`}
            >
              All Suits
            </button>
            {collections
              .slice()
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((col) => (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCollectionId === col.id}
                  onClick={() => onSelectCollection(col.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCollectionId === col.id
                      ? 'bg-[#141413] text-[#F7F5F2]'
                      : 'bg-[#EFECE6] text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {col.name}
                </button>
              ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[240px]">
              <Search
                className="w-4 h-4 text-[#5C5A55] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search suits by fabric, color, or name"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search color, fabric, or suit..."
                className="w-full pl-9 pr-8 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] placeholder:text-[#5C5A55]/70 focus:outline-none focus:border-[#141413]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <label className="sr-only" htmlFor="catalog-sort">
              Sort suits
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'name-asc')
              }
              className="px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="py-16 px-6 text-center bg-[#EFECE6] border border-[#141413]/10">
            <h3 className="font-editorial text-2xl font-bold text-[#141413] mb-2">
              No suits match your search
            </h3>
            <p className="text-sm text-[#5C5A55] mb-6 max-w-md mx-auto">
              Try clearing your search or view all available suits.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCollection('all');
                onSearchChange('');
              }}
              className="px-5 py-2.5 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer"
            >
              Show All Suits
            </button>
          </div>
        ) : (
          /* 3-Column Editorial Product Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const collectionName =
                collectionMap.get(product.collectionId)?.name ?? 'Classic Suits';
              const stockStatus = getProductStockStatus(product, lowStockThreshold);
              const totalUnits = getTotalStock(product.inventory);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#F7F5F2] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    <div className="aspect-[3/4] w-full bg-[#EFECE6] overflow-hidden mb-4 border border-[#141413]/8">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        fallbackLabel={product.name}
                      />
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C5A55] mb-1.5">
                      <span className="truncate">{collectionName}</span>
                      <span className="shrink-0 tabular-nums font-medium">
                        {stockStatus === 'out_of_stock'
                          ? 'Sold Out'
                          : totalUnits <= 12
                            ? `Only ${totalUnits} left`
                            : 'In Stock'}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4 min-h-[3.25rem] mb-1">
                      <h3 className="font-editorial text-lg leading-snug font-semibold text-[#141413] group-hover:text-[#8A6238] transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-[15px] font-semibold text-[#141413] tabular-nums shrink-0 pt-0.5">
                        {formatCurrency(product.price)}
                      </span>
                    </div>

                    <p className="text-xs text-[#5C5A55] truncate">
                      {product.colorway} · {product.fabric}
                    </p>
                  </button>
                </article>
              );
            })}

            {/* Intentional 6th Slot Editorial Card when 5 items keep 3x2 grid balanced */}
            {products.length % 3 === 2 && (
              <div className="hidden lg:flex flex-col justify-between bg-[#141413] text-[#F7F5F2] p-8 aspect-[3/4]">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C7A173] mb-4">
                    Custom Fitting Service
                  </p>
                  <h3 className="font-editorial text-2xl font-bold leading-snug mb-4 text-balance">
                    Need custom measurements or wedding suiting?
                  </h3>
                  <p className="text-sm text-[#F7F5F2]/75 leading-relaxed">
                    Book a visit to our showroom to choose from our full range of wool and formal fabrics, or get free alterations on any ready-to-wear suit.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15">
                  <a
                    href="#concierge"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#F7F5F2] hover:text-[#C7A173] transition-colors"
                  >
                    <span>Book a Fitting</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
