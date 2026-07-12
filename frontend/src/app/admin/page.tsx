'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { useDiscounts } from '@/hooks/useDiscounts';
import { Card } from '@/components/ui/Card';
import { getProducts } from '@/lib/productStore';
import { Package, ShoppingCart, Users, DollarSign, Warehouse } from 'lucide-react';

export default function AdminDashboardPage() {
  const { language, t } = useLanguage();
  const { activeDiscounts } = useDiscounts();

  const allProducts = getProducts();
  const totalProducts = allProducts.length;
  const totalStock = allProducts.reduce((sum, p) => sum + p.stock, 0);
  const outOfStock = allProducts.filter((p) => p.stock === 0).length;
  const totalValue = allProducts.reduce((sum, p) => sum + p.price * p.stock, 0);

  const stats = [
    { icon: Package, label: language === 'en' ? 'Total Products' : 'کل محصولات', value: totalProducts, color: 'bg-sage-100 text-sage-600' },
    { icon: Warehouse, label: language === 'en' ? 'Total Stock' : 'مجموع موجودی', value: totalStock, color: 'bg-nude-100 text-nude-600' },
    { icon: ShoppingCart, label: language === 'en' ? 'Out of Stock' : 'ناموجود', value: outOfStock, color: 'bg-red-100 text-red-600' },
    { icon: DollarSign, label: language === 'en' ? 'Inventory Value' : 'ارزش موجودی', value: `${(totalValue / 1000000).toFixed(1)}M`, color: 'bg-cream-100 text-cream-600' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-nude-800">{t('admin.dashboard')}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-4">
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-nude-500">{stat.label}</p>
                <p className="text-2xl font-bold text-nude-800">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Card>
          <h3 className="mb-4 text-sm font-semibold text-nude-800 uppercase tracking-wider">
            {language === 'en' ? 'Product Inventory' : 'موجودی محصولات'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-nude-200 text-nude-500">
                  <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Product' : 'محصول'}</th>
                  <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Price' : 'قیمت'}</th>
                  <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Stock' : 'موجودی'}</th>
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
                    <td className="py-3 pr-4 text-nude-600">
                      {language === 'en'
                        ? `${product.price.toLocaleString()} T`
                        : `${product.price.toLocaleString('fa-IR')} تومان`}
                    </td>
                    <td className="py-3 pr-4">
                      <span className={product.stock === 0 ? 'text-red-500 font-medium' : 'text-nude-600'}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3">
                      {product.stock === 0 ? (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-600">
                          {language === 'en' ? 'Out of Stock' : 'ناموجود'}
                        </span>
                      ) : product.stock <= 5 ? (
                        <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-medium text-cream-700">
                          {language === 'en' ? 'Low Stock' : 'موجودی کم'}
                        </span>
                      ) : (
                        <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-xs font-medium text-sage-600">
                          {language === 'en' ? 'In Stock' : 'موجود'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
