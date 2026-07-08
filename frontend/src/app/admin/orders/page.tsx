'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import type { Order, OrderStatus } from '@/types';
import { cn } from '@/lib/cn';

const mockOrders: Order[] = [
  {
    id: 'ord-001',
    userId: 'user-1',
    items: [],
    total: 850000,
    discount: 85000,
    finalTotal: 765000,
    status: 'pending-payment',
    shippingAddress: 'Tehran, Iran',
    postalCode: '1234567890',
    createdAt: '2026-07-01T10:00:00Z',
    updatedAt: '2026-07-01T10:00:00Z',
  },
  {
    id: 'ord-002',
    userId: 'user-2',
    items: [],
    total: 1200000,
    discount: 0,
    finalTotal: 1200000,
    status: 'processing',
    shippingAddress: 'Shiraz, Iran',
    postalCode: '9876543210',
    createdAt: '2026-06-28T14:30:00Z',
    updatedAt: '2026-06-29T09:00:00Z',
  },
  {
    id: 'ord-003',
    userId: 'user-3',
    items: [],
    total: 2200000,
    discount: 220000,
    finalTotal: 1980000,
    status: 'shipped',
    trackingCode: 'TM-123456789',
    shippingAddress: 'Isfahan, Iran',
    postalCode: '12348765',
    createdAt: '2026-06-25T08:00:00Z',
    updatedAt: '2026-06-27T12:00:00Z',
  },
];

const statusKeys: Record<OrderStatus, string> = {
  'pending-payment': 'admin.orderStatus.pending-payment',
  'processing': 'admin.orderStatus.processing',
  'shipped': 'admin.orderStatus.shipped',
  'delivered': 'admin.orderStatus.delivered',
  'cancelled': 'admin.orderStatus.cancelled',
  'returned': 'admin.orderStatus.returned',
};

export default function AdminOrdersPage() {
  const { language, t } = useLanguage();
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({});
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              trackingCode:
                newStatus === 'shipped' ? trackingInputs[orderId] || o.trackingCode : o.trackingCode,
              updatedAt: new Date().toISOString(),
            }
          : o
      )
    );
  };

  const statusOptions: OrderStatus[] = [
    'pending-payment',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'returned',
  ];

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-semibold text-nude-800">{t('admin.orders')}</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-nude-800">#{order.id}</span>
                  <Badge
                    variant={
                      order.status === 'delivered'
                        ? 'success'
                        : order.status === 'cancelled' || order.status === 'returned'
                        ? 'danger'
                        : order.status === 'shipped'
                        ? 'warning'
                        : 'default'
                    }
                  >
                    {t(statusKeys[order.status])}
                  </Badge>
                </div>
                <p className="text-xs text-nude-500">
                  {order.createdAt} — {order.shippingAddress}
                </p>
                <p className="text-sm font-medium text-nude-700">
                    {language === 'en'
                      ? `${order.finalTotal.toLocaleString()} T`
                      : `${order.finalTotal.toLocaleString('fa-IR')} تومان`}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:items-end">
                {order.status === 'shipped' && order.trackingCode && (
                  <p className="text-xs text-sage-600">
                    {t('admin.tracking')} {order.trackingCode}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(order.id, status)}
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                        order.status === status
                          ? 'bg-nude-500 text-white'
                          : 'bg-nude-100 text-nude-600 hover:bg-nude-200'
                      )}
                    >
                      {t(statusKeys[status])}
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex gap-2">
                  <Input
                    placeholder={t('admin.trackingPlaceholder')}
                    value={trackingInputs[order.id] || ''}
                    onChange={(e) =>
                      setTrackingInputs((prev) => ({ ...prev, [order.id]: e.target.value }))
                    }
                    className="h-8 text-xs"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusChange(order.id, 'shipped')}
                    disabled={!trackingInputs[order.id]}
                  >
                    {t('admin.ship')}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
