import type { Order, CreateOrderInput, CartItem } from '../types';
import { products } from '../data';
import { v4 as uuid } from 'uuid';

const orders: Order[] = [];

function calculateDiscount(items: CartItem[], discountId?: string): number {
  if (!discountId) return 0;
  // Mock discount calculation - 10% global
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return Math.round(subtotal * 0.1);
}

export function createOrder(input: CreateOrderInput): Order {
  const subtotal = input.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = calculateDiscount(input.items, input.discountId);
  const finalTotal = subtotal - discount;

  // Deduct stock
  for (const item of input.items) {
    const product = products.find((p) => p.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  }

  const order: Order = {
    id: `ord-${uuid().slice(0, 8)}`,
    userId: input.userId,
    items: input.items,
    total: subtotal,
    discount,
    finalTotal,
    status: 'pending-payment',
    shippingAddress: input.shippingAddress,
    postalCode: input.postalCode,
    notes: input.notes,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  orders.push(order);
  return order;
}

export function getOrders(): Order[] {
  return orders;
}

export function getOrder(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function updateOrderStatus(id: string, status: Order['status'], trackingCode?: string): Order | undefined {
  const order = orders.find((o) => o.id === id);
  if (!order) return undefined;
  order.status = status;
  if (trackingCode) order.trackingCode = trackingCode;
  order.updatedAt = new Date().toISOString();
  return order;
}
