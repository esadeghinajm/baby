'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { products as initialProducts } from '@/data/products';
import type { Product } from '@/types';
import { generateId } from '@/lib/utils';

export default function AdminProductsPage() {
  const { language, t } = useLanguage();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleNew = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-nude-800">{t('admin.products')}</h1>
        <Button onClick={handleNew} size="sm">
          <Plus className="h-4 w-4" />
          {t('admin.newProduct')}
        </Button>
      </div>

      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-nude-200 text-nude-500">
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Product' : 'محصول'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Price' : 'قیمت'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Stock' : 'موجودی'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Category' : 'دسته'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Actions' : 'عملیات'}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-nude-100 hover:bg-nude-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-nude-100">
                        <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <span className="font-medium text-nude-800">
                        {language === 'en' ? product.name : product.nameFa}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-nude-600">
                    {language === 'en'
                      ? `${product.price.toLocaleString()} T`
                      : `${product.price.toLocaleString('fa-IR')} تومان`}
                  </td>
                  <td className="px-4 py-3">
                    <span className={product.stock === 0 ? 'text-red-500 font-medium' : 'text-nude-600'}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-nude-600">{product.categoryId}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="rounded-lg p-2 text-nude-500 hover:bg-nude-100 hover:text-nude-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="rounded-lg p-2 text-nude-500 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingProduct ? t('admin.editProduct') : t('admin.newProduct')}
      >
        <div className="space-y-4">
          <Input
            label={language === 'en' ? 'Product Name (English)' : 'نام محصول (انگلیسی)'}
            defaultValue={editingProduct?.name || ''}
          />
          <Input
            label={language === 'en' ? 'Product Name (Persian)' : 'نام محصول (فارسی)'}
            defaultValue={editingProduct?.nameFa || ''}
          />
          <Textarea
            label={language === 'en' ? 'Description (English)' : 'توضیحات (انگلیسی)'}
            defaultValue={editingProduct?.description || ''}
          />
          <Input
            label={language === 'en' ? 'Price (Toman)' : 'قیمت (تومان)'}
            type="number"
            defaultValue={editingProduct?.price || ''}
          />
          <Input
            label={language === 'en' ? 'Stock' : 'موجودی'}
            type="number"
            defaultValue={editingProduct?.stock || ''}
          />
          <div className="flex gap-2 pt-4">
            <Button variant="outline" fullWidth onClick={() => setShowModal(false)}>
              {t('common.cancel')}
            </Button>
            <Button fullWidth onClick={() => setShowModal(false)}>
              {t('common.save')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
