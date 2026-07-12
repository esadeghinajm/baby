export type AgeStage = '0-3m' | '3-6m' | '6-9m' | '9-12m';

export type SensoryMilestone = 'teething' | 'sleeping' | 'motor-skills' | 'visual' | 'auditory' | 'tactile';

export type ProductCategory = 'clothing' | 'toys' | 'feeding' | 'nursery' | 'bath' | 'gifts';

export type OrderStatus = 'pending-payment' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';

export type UserRelationship = 'parent' | 'relative' | 'friend';

export type DiscountType = 'percentage' | 'fixed';
export type DiscountScope = 'product' | 'category' | 'global';

export type Gender = 'boy' | 'girl' | 'neutral';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  color?: string;
}

export interface ProductColor {
  hex: string;
  name: string;
  nameFa: string;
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

export interface Product {
  id: string;
  name: string;
  nameFa: string;
  description: string;
  descriptionFa: string;
  price: number;
  comparePrice?: number;
  stock: number;
  images: ProductImage[];
  colors: ProductColor[];
  categoryId: string;
  ageStages: AgeStage[];
  sensoryMilestones: SensoryMilestone[];
  tags: string[];
  material?: string;
  materialFa?: string;
  careInstructions?: string;
  careInstructionsFa?: string;
  weight?: number;
  dimensions?: string;
  discountId?: string;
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
  product: Product;
  quantity: number;
  colorIndex: number;
  giftWrap: boolean;
  giftNote: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  postalCode: string;
  childName: string;
  childGender: Gender;
  relationship: UserRelationship;
  createdAt: string;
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

export interface Banner {
  id: string;
  image: string;
  titleEn: string[];
  titleFa: string[];
  subtitle: string;
  cta: string;
  trust: string;
  link?: string;
  active: boolean;
  order: number;
}

export type Language = 'en' | 'fa';

export interface TranslationMap {
  [key: string]: string | TranslationMap;
}
