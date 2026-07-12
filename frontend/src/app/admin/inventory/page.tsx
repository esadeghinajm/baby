'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getProducts } from '@/lib/productStore';
import { Warehouse, AlertTriangle, Package } from 'lucide-react';

export default function AdminInventoryPage() {
  const { language, t } = useLanguage();

  const allProducts = getProducts();
  const totalProducts = allProducts.length;
  const totalStock = allProducts.reduce((sum, p) => sum + p.stock, 0);
  const outOfStock = allProducts.filter((p) => p.stock === 0);
  const lowStock = allProducts.filter((p) => p.stock > 0 && p.stock <= 5);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-nude-800">{t('admin.inventory')}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-sage-100 p-3">
              <Package className="h-6 w-6 text-sage-600" />
            </div>
            <div>
              <p className="text-xs text-nude-500">{language === 'en' ? 'Total Stock' : 'مجموع موجودی'}</p>
              <p className="text-2xl font-bold text-nude-800">{totalStock}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-cream-100 p-3">
              <AlertTriangle className="h-6 w-6 text-cream-600" />
            </div>
            <div>
              <p className="text-xs text-nude-500">{language === 'en' ? 'Low Stock Items' : 'موجودی کم'}</p>
              <p className="text-2xl font-bold text-nude-800">{lowStock.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-red-100 p-3">
              <Warehouse className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-nude-500">{language === 'en' ? 'Out of Stock' : 'ناموجود'}</p>
              <p className="text-2xl font-bold text-nude-800">{outOfStock.length}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-8">
        <h3 className="mb-4 text-sm font-semibold text-nude-800 uppercase tracking-wider">
          {language === 'en' ? 'All Products Inventory' : 'موجودی همه محصولات'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-nude-200 text-nude-500">
                <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Product' : 'محصول'}</th>
                <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Stock' : 'موجودی'}</th>
                <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Price' : 'قیمت'}</th>
                <th className="py-3 font-medium">{language === 'en' ? 'Status' : 'وضعیت'}</th>
              </tr>
            </thead>
            <tbody>
              {allProducts.map((product) => (
                <tr key={product.id} className="border-b border-nude-100">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-nude-100">
                        <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <span className="font-medium text-nude-800">
                        {language === 'en' ? product.name : product.nameFa}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={product.stock === 0 ? 'text-red-500 font-medium' : 'text-nude-600'}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-nude-600">
                    {language === 'en'
                      ? `${product.price.toLocaleString()} T`
                      : `${product.price.toLocaleString('fa-IR')} تومان`}
                  </td>
                  <td className="py-3">
                    {product.stock === 0 ? (
                      <Badge variant="soldout">{language === 'en' ? 'Out of Stock' : 'ناموجود'}</Badge>
                    ) : product.stock <= 5 ? (
                      <Badge variant="warning">{language === 'en' ? 'Low Stock' : 'موجودی کم'}</Badge>
                    ) : (
                      <Badge variant="success">{language === 'en' ? 'In Stock' : 'موجود'}</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
