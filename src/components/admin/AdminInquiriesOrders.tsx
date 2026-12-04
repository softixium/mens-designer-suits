import React, { useState } from 'react';
import { DemoOrder, DemoOrderStatus, Inquiry, InquiryStatus } from '../../types/store';
import { formatCurrency } from '../../utils/storeLogic';

interface AdminInquiriesOrdersProps {
  inquiries: Inquiry[];
  orders: DemoOrder[];
  onUpdateInquiry: (
    inquiryId: string,
    updates: Partial<Pick<Inquiry, 'status' | 'adminNotes'>>
  ) => void;
  onUpdateOrderStatus: (orderId: string, status: DemoOrderStatus) => void;
}

export const AdminInquiriesOrders: React.FC<AdminInquiriesOrdersProps> = ({
  inquiries,
  orders,
  onUpdateInquiry,
  onUpdateOrderStatus,
}) => {
  const [subTab, setSubTab] = useState<'inquiries' | 'orders'>('inquiries');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');

  const filteredInquiries = inquiries.filter((inq) =>
    statusFilter === 'all' ? true : inq.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413]">
            Customer Requests &amp; Orders
          </h2>
          <p className="text-xs text-[#5C5A55] mt-1">
            View fitting appointments from the website form and demo bag orders.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-neutral-200/70 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('inquiries')}
            className={`px-3.5 py-1.5 font-medium cursor-pointer tabular-nums ${
              subTab === 'inquiries' ? 'bg-white text-[#141413]' : 'text-[#5C5A55]'
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('orders')}
            className={`px-3.5 py-1.5 font-medium cursor-pointer tabular-nums ${
              subTab === 'orders' ? 'bg-white text-[#141413]' : 'text-[#5C5A55]'
            }`}
          >
            Demo Orders ({orders.length})
          </button>
        </div>
      </div>

      {subTab === 'inquiries' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {(['all', 'new', 'contacted', 'scheduled', 'archived'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 border capitalize cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#141413] text-[#F7F5F2] border-[#141413]'
                    : 'bg-white text-[#5C5A55] border-neutral-300 hover:text-[#141413]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredInquiries.length === 0 ? (
            <div className="bg-white border border-neutral-200 p-10 text-center text-xs text-[#5C5A55]">
              No inquiries match the selected status.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white border border-neutral-200 p-5 space-y-4 text-xs"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[#5C5A55] mb-1">
                        <span className="font-medium text-[#141413]">{inq.customerName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{inq.email}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{inq.phone}</span>
                      </div>
                      <p className="text-sm font-medium text-[#141413]">
                        {inq.serviceType}
                        {inq.productInterest ? ` — ${inq.productInterest}` : ''}
                      </p>
                      <p className="text-[#5C5A55] mt-1 tabular-nums">
                        Preferred Date: {inq.preferredDate} · Submitted{' '}
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label htmlFor={`inq-status-${inq.id}`} className="text-[#5C5A55]">
                        Status:
                      </label>
                      <select
                        id={`inq-status-${inq.id}`}
                        value={inq.status}
                        onChange={(e) =>
                          onUpdateInquiry(inq.id, {
                            status: e.target.value as InquiryStatus,
                          })
                        }
                        className="px-3 py-1.5 border border-neutral-300 bg-white font-medium text-[#141413]"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-[#141413] leading-relaxed bg-neutral-50 border border-neutral-200 p-3">
                    {inq.message}
                  </p>

                  <div>
                    <label
                      htmlFor={`inq-notes-${inq.id}`}
                      className="block text-[#5C5A55] mb-1"
                    >
                      Store Team Notes
                    </label>
                    <input
                      id={`inq-notes-${inq.id}`}
                      type="text"
                      value={inq.adminNotes}
                      onChange={(e) =>
                        onUpdateInquiry(inq.id, { adminNotes: e.target.value })
                      }
                      placeholder="Write notes for your tailoring team..."
                      className="w-full px-3 py-2 border border-neutral-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-neutral-200 divide-y divide-neutral-200">
          {orders.length === 0 ? (
            <p className="p-10 text-center text-xs text-[#5C5A55]">
              No demo orders recorded yet.
            </p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="p-5 space-y-3 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-mono font-bold text-sm text-[#141413] tabular-nums">
                      {order.orderNumber}
                    </p>
                    <p className="text-[#5C5A55] mt-0.5">
                      {order.customerName} · {order.email} · {order.shippingCity}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-[#141413] tabular-nums">
                      {formatCurrency(order.subtotal)}
                    </span>
                    <select
                      aria-label={`Order status for ${order.orderNumber}`}
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(order.id, e.target.value as DemoOrderStatus)
                      }
                      className="px-3 py-1.5 border border-neutral-300 bg-white font-medium"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="dispatched">Dispatched</option>
                    </select>
                  </div>
                </div>

                <div className="bg-neutral-50 border border-neutral-200 p-3 space-y-1">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>
                        {item.productName} ({item.sku}) · Size EU {item.size} × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {order.notes && (
                    <p className="text-[#5C5A55] pt-1 border-t border-neutral-200">
                      Notes: {order.notes}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
