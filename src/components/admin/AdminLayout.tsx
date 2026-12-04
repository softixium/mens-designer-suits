import React, { useState } from 'react';
import {
  Boxes,
  ExternalLink,
  FileEdit,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Shirt,
  X,
} from 'lucide-react';
import {
  AdminCredentials,
  Collection,
  DemoOrderStatus,
  Inquiry,
  Product,
  SiteContent,
  StoreState,
  SuitSize,
} from '../../types/store';
import { AdminCollections } from './AdminCollections';
import { AdminContentSettings } from './AdminContentSettings';
import { AdminInquiriesOrders } from './AdminInquiriesOrders';
import { AdminInventory } from './AdminInventory';
import { AdminOverview, AdminTab } from './AdminOverview';
import { AdminProducts } from './AdminProducts';

interface AdminLayoutProps {
  state: StoreState;
  onViewStorefront: () => void;
  onSignOut: () => void;
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveCollection: (collection: Collection) => void;
  onDeleteCollection: (collectionId: string) => void;
  onUpdateSizeStock: (productId: string, size: SuitSize, quantity: number) => void;
  onUpdateInquiry: (
    inquiryId: string,
    updates: Partial<Pick<Inquiry, 'status' | 'adminNotes'>>
  ) => void;
  onUpdateOrderStatus: (orderId: string, status: DemoOrderStatus) => void;
  onSaveContent: (content: SiteContent) => void;
  onSaveCredentials: (credentials: AdminCredentials) => void;
  onResetDemoData: () => void;
}

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Suits', icon: Shirt },
  { id: 'collections', label: 'Collections', icon: FolderKanban },
  { id: 'inventory', label: 'Stock by Size', icon: Boxes },
  { id: 'inquiries', label: 'Requests & Orders', icon: MessageSquare },
  { id: 'content', label: 'Website Settings', icon: FileEdit },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  state,
  onViewStorefront,
  onSignOut,
  onSaveProduct,
  onDeleteProduct,
  onSaveCollection,
  onDeleteCollection,
  onUpdateSizeStock,
  onUpdateInquiry,
  onUpdateOrderStatus,
  onSaveContent,
  onSaveCredentials,
  onResetDemoData,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label ?? 'Overview';

  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#141413] flex">
      {/* Desktop Sidebar (256px) */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-[#141413] text-[#F7F5F2] flex-col justify-between border-r border-neutral-800">
        <div>
          <div className="px-6 py-5 border-b border-white/10">
            <p className="font-editorial text-xl font-bold tracking-wider truncate">
              {state.siteContent.brandName || 'YOUR BRAND NAME'}
            </p>
            <p className="text-[11px] text-[#F7F5F2]/55 mt-0.5">
              Store Admin Demo
            </p>
          </div>

          <nav aria-label="Admin sections" className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'bg-white text-[#141413]'
                      : 'text-[#F7F5F2]/75 hover:bg-white/10 hover:text-[#F7F5F2]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <p className="text-[11px] text-[#F7F5F2]/55 leading-relaxed">
            LocalStorage Demo Mode · Softixium Sales Showcase
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#F7F5F2]/80 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#141413]/60 flex"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="w-64 bg-[#141413] text-[#F7F5F2] h-full flex flex-col justify-between p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <span className="font-editorial text-lg font-medium">Admin Portal</span>
                <button
                  type="button"
                  aria-label="Close admin menu"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-1 text-[#F7F5F2]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-medium cursor-pointer text-left ${
                        isActive ? 'bg-white text-[#141413]' : 'text-[#F7F5F2]/80'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="flex items-center gap-2 px-3 py-2 text-xs text-[#F7F5F2]/80"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-14 bg-white border-b border-neutral-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open admin navigation"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-1.5 text-[#141413] border border-neutral-200"
            >
              <Menu className="w-4 h-4" />
            </button>
            <p className="text-xs text-[#5C5A55] truncate">
              Admin <span aria-hidden="true">/</span>{' '}
              <span className="font-medium text-[#141413]">{activeLabel}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onViewStorefront}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer whitespace-nowrap"
            >
              <span>View Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full [&_h2]:font-sans">
          {activeTab === 'overview' && (
            <AdminOverview state={state} onNavigateTab={setActiveTab} />
          )}
          {activeTab === 'products' && (
            <AdminProducts
              products={state.products}
              collections={state.collections}
              onSaveProduct={onSaveProduct}
              onDeleteProduct={onDeleteProduct}
            />
          )}
          {activeTab === 'collections' && (
            <AdminCollections
              collections={state.collections}
              products={state.products}
              onSaveCollection={onSaveCollection}
              onDeleteCollection={onDeleteCollection}
            />
          )}
          {activeTab === 'inventory' && (
            <AdminInventory
              products={state.products}
              collections={state.collections}
              lowStockThreshold={state.siteContent.lowStockThreshold}
              onUpdateSizeStock={onUpdateSizeStock}
            />
          )}
          {activeTab === 'inquiries' && (
            <AdminInquiriesOrders
              inquiries={state.inquiries}
              orders={state.orders}
              onUpdateInquiry={onUpdateInquiry}
              onUpdateOrderStatus={onUpdateOrderStatus}
            />
          )}
          {activeTab === 'content' && (
            <AdminContentSettings
              key={state.siteContent.heroHeadline + state.siteContent.brandName}
              siteContent={state.siteContent}
              adminCredentials={state.adminCredentials}
              onSaveContent={onSaveContent}
              onSaveCredentials={onSaveCredentials}
              onResetDemoData={onResetDemoData}
            />
          )}
        </main>
      </div>
    </div>
  );
};
