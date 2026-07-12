import { getProducts } from '@/lib/productStore';
import ProductDetail from './ProductDetail';

export function generateStaticParams() {
  return getProducts().map((product) => ({ id: product.id }));
}

export default function ProductDetailPage() {
  return <ProductDetail />;
}
