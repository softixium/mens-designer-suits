import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StoreState } from '../../types/store';
import {
  computeDashboardMetrics,
  formatCurrency,
  getProductStockStatus,
  getTotalStock,
} from '../../utils/storeLogic';

export type AdminTab =
  | 'overview'
  | 'products'
  | 'collections'
  | 'inventory'
  | 'inquiries'
  | 'content';

interface AdminOverviewProps {
  state: StoreState;
  onNavigateTab: (tab: AdminTab) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ state, onNavigateTab }) => {
  const metrics = computeDashboardMetrics(state);
  const threshold = state.siteContent.lowStockThreshold ?? 2;

  const lowStockProducts = state.products.filter(
    (p) => getProductStockStatus(p, threshold) !== 'in_stock'
  );

  const recentInquiries = state.inquiries.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold text-[#141413]">Store Overview</h2>
        <p className="text-xs text-[#5C5A55] mt-1">
          Quick summary of your suits, stock levels, and customer requests saved in this browser.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-neutral-200 p-5">
          <p className="text-xs text-[#5C5A55]">Live Suits</p>
          <p className="text-2xl font-bold text-[#141413] tabular-nums mt-1">
            {metrics.activeProductsCount}{' '}
            <span className="text-xs font-normal text-[#5C5A55]">
              / {metrics.totalProductsCount} total
            </span>
          </p>
        </div>

        <div className="bg-white border border-neutral-200 p-5">
          <p className="text-xs text-[#5C5A55]">Total Stock Value</p>
          <p className="text-2xl font-bold text-[#141413] tabular-nums mt-1">
            {formatCurrency(metrics.totalCatalogValue)}
          </p>
          <p className="text-xs text-[#5C5A55] tabular-nums mt-1">
            {metrics.totalUnitsInStock} pieces in {state.collections.length} collections
          </p>
        </div>

        <div className="bg-white border border-neutral-200 p-5">
          <p className="text-xs text-[#5C5A55]">Low Stock Alerts</p>
          <p className="text-2xl font-bold text-[#9A5B13] tabular-nums mt-1">
            {metrics.lowStockProductCount} suits
          </p>
          <p className="text-xs text-[#5C5A55] tabular-nums mt-1">
            {metrics.outOfStockSizeSlots} sizes out of stock
          </p>
        </div>

        <div className="bg-white border border-neutral-200 p-5">
          <p className="text-xs text-[#5C5A55]">Open Customer Requests</p>
          <p className="text-2xl font-bold text-[#141413] tabular-nums mt-1">
            {metrics.openInquiriesCount}
          </p>
          <p className="text-xs text-[#5C5A55] tabular-nums mt-1">
            {metrics.totalOrdersCount} demo orders ({formatCurrency(metrics.demoOrderRevenue)})
          </p>
        </div>
      </div>

      {/* Two-Column Operational Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Low Stock Watchlist */}
        <div className="xl:col-span-6 bg-white border border-neutral-200">
          <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#141413]">Low Stock List</h3>
            <button
              type="button"
              onClick={() => onNavigateTab('inventory')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] hover:text-[#8A6238] cursor-pointer"
            >
              <span>Update Stock</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {lowStockProducts.length === 0 ? (
            <p className="p-5 text-xs text-[#5C5A55]">
              All suits have enough stock (more than {threshold} pieces per size).
            </p>
          ) : (
            <div className="divide-y divide-neutral-200">
              {lowStockProducts.map((product) => {
                const status = getProductStockStatus(product, threshold);
                const total = getTotalStock(product.inventory);
                return (
                  <div
                    key={product.id}
                    className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#141413] truncate">{product.name}</p>
                      <p className="text-[#5C5A55] font-mono tabular-nums mt-0.5">
                        {product.sku}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`font-medium ${
                          status === 'out_of_stock' ? 'text-[#B91C1C]' : 'text-[#9A5B13]'
                        }`}
                      >
                        {status === 'out_of_stock' ? 'Out of Stock' : 'Low Stock'}
                      </span>
                      <p className="text-[#5C5A55] tabular-nums mt-0.5">
                        {total} units left
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Client Inquiries */}
        <div className="xl:col-span-6 bg-white border border-neutral-200">
          <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#141413]">Recent Customer Requests</h3>
            <button
              type="button"
              onClick={() => onNavigateTab('inquiries')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] hover:text-[#8A6238] cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="p-5 text-xs text-[#5C5A55]">
              No requests yet. Messages from the Book a Fitting form appear here.
            </p>
          ) : (
            <div className="divide-y divide-neutral-200">
              {recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#141413] truncate">
                      {inq.customerName} · {inq.serviceType}
                    </p>
                    <p className="text-[#5C5A55] truncate mt-0.5">
                      {inq.productInterest || inq.message}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 font-medium capitalize ${
                      inq.status === 'new'
                        ? 'text-[#9A5B13]'
                        : inq.status === 'scheduled'
                          ? 'text-[#166534]'
                          : 'text-[#5C5A55]'
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
