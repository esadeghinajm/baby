export type AgeStage = '0-3m' | '3-6m' | '6-9m' | '9-12m';
export type SensoryMilestone = 'teething' | 'sleeping' | 'motor-skills' | 'visual' | 'auditory' | 'tactile';
export type OrderStatus = 'pending-payment' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
export type DiscountType = 'percentage' | 'fixed';
export type DiscountScope = 'product' | 'category' | 'global';
export type Gender = 'boy' | 'girl' | 'neutral';
export type UserRelationship = 'parent' | 'relative' | 'friend';

export interface Product {
  id: string;
  name: string;
  nameFa: string;
  description: string;
  descriptionFa: string;
  price: number;
  comparePrice?: number;
  stock: number;
  images: { id: string; url: string; alt: string; color?: string }[];
  colors: { hex: string; name: string; nameFa: string }[];
  categoryId: string;
  ageStages: AgeStage[];
  sensoryMilestones: SensoryMilestone[];
  tags: string[];
  material?: string;
  materialFa?: string;
  featured: boolean;
  newArrival: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  nameFa: string;
  slug: string;
  description: string;
  descriptionFa: string;
  image: string;
  parentId: string | null;
  order: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  colorIndex: number;
  giftWrap: boolean;
  giftNote: string;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  discount: number;
  finalTotal: number;
  status: OrderStatus;
  trackingCode?: string;
  shippingAddress: string;
  postalCode: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Discount {
  id: string;
  name: string;
  scope: DiscountScope;
  type: DiscountType;
  value: number;
  categoryId?: string;
  productId?: string;
  startDate?: string;
  endDate?: string;
  permanent: boolean;
  priority: number;
  active: boolean;
}

export interface CreateOrderInput {
  userId: string;
  items: CartItem[];
  shippingAddress: string;
  postalCode: string;
  notes?: string;
  discountId?: string;
}

export interface OutOfStockNotification {
  id: string;
  productId: string;
  phone: string;
  createdAt: string;
  notified: boolean;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  message: string;
  status: 'open' | 'answered' | 'closed';
  createdAt: string;
  updatedAt: string;
}
