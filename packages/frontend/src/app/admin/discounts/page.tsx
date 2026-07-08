'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useDiscounts } from '@/hooks/useDiscounts';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Plus, Pencil, Trash2, Power } from 'lucide-react';
import type { Discount, DiscountScope, DiscountType } from '@/types';
import { cn } from '@/lib/cn';

export default function AdminDiscountsPage() {
  const { language, t } = useLanguage();
  const { discounts, addDiscount, updateDiscount, deleteDiscount } = useDiscounts();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Discount | null>(null);
  const [form, setForm] = useState({
    name: '',
    scope: 'product' as DiscountScope,
    type: 'percentage' as DiscountType,
    value: 0,
    permanent: true,
    priority: 1,
    active: true,
    productId: '',
    categoryId: '',
    startDate: '',
    endDate: '',
  });

  const handleNew = () => {
    setEditing(null);
    setForm({
      name: '',
      scope: 'product',
      type: 'percentage',
      value: 0,
      permanent: true,
      priority: 1,
      active: true,
      productId: '',
      categoryId: '',
      startDate: '',
      endDate: '',
    });
    setShowModal(true);
  };

  const handleEdit = (discount: Discount) => {
    setEditing(discount);
    setForm({
      name: discount.name,
      scope: discount.scope,
      type: discount.type,
      value: discount.value,
      permanent: discount.permanent,
      priority: discount.priority,
      active: discount.active,
      productId: discount.productId || '',
      categoryId: discount.categoryId || '',
      startDate: discount.startDate || '',
      endDate: discount.endDate || '',
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editing) {
      updateDiscount(editing.id, { ...form, value: Number(form.value), priority: Number(form.priority) });
    } else {
      addDiscount({
        id: `disc-${Date.now()}`,
        ...form,
        value: Number(form.value),
        priority: Number(form.priority),
      });
    }
    setShowModal(false);
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-nude-800">{t('admin.discounts')}</h1>
        <Button onClick={handleNew} size="sm">
          <Plus className="h-4 w-4" />
          {language === 'en' ? 'Add Discount' : 'افزودن تخفیف'}
        </Button>
      </div>

      <div className="space-y-3">
        {discounts.map((discount) => (
          <Card key={discount.id}>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-nude-800">{discount.name}</span>
                  <Badge variant={discount.active ? 'success' : 'default'}>
                    {discount.active ? (language === 'en' ? 'Active' : 'فعال') : (language === 'en' ? 'Inactive' : 'غیرفعال')}
                  </Badge>
                  <Badge>
                    {discount.type === 'percentage' ? `${discount.value}%` : `${discount.value.toLocaleString()} T`}
                  </Badge>
                  <Badge>{discount.scope}</Badge>
                </div>
                <p className="text-xs text-nude-500">
                  {language === 'en' ? `Priority: ${discount.priority}` : `اولویت: ${discount.priority}`}
                  {discount.permanent ? ` — ${language === 'en' ? 'Permanent' : 'دائمی'}` : ''}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateDiscount(discount.id, { active: !discount.active })}
                  className={cn(
                    'rounded-lg p-2',
                    discount.active ? 'text-sage-600 hover:bg-sage-50' : 'text-nude-400 hover:bg-nude-100'
                  )}
                >
                  <Power className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleEdit(discount)}
                  className="rounded-lg p-2 text-nude-500 hover:bg-nude-100 hover:text-nude-700"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteDiscount(discount.id)}
                  className="rounded-lg p-2 text-nude-500 hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editing ? (language === 'en' ? 'Edit Discount' : 'ویرایش تخفیف') : (language === 'en' ? 'New Discount' : 'تخفیف جدید')}
      >
        <div className="space-y-4">
          <Input
            label={language === 'en' ? 'Name' : 'نام'}
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Select
            label={language === 'en' ? 'Scope' : 'حوزه'}
            value={form.scope}
            onChange={(e) => setForm((prev) => ({ ...prev, scope: e.target.value as DiscountScope }))}
            options={[
              { value: 'product', label: language === 'en' ? 'Product' : 'محصول' },
              { value: 'category', label: language === 'en' ? 'Category' : 'دسته' },
              { value: 'global', label: language === 'en' ? 'Global' : 'سراسری' },
            ]}
          />
          <Select
            label={language === 'en' ? 'Type' : 'نوع'}
            value={form.type}
            onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value as DiscountType }))}
            options={[
              { value: 'percentage', label: language === 'en' ? 'Percentage' : 'درصدی' },
              { value: 'fixed', label: language === 'en' ? 'Fixed Amount' : 'مبلغ ثابت' },
            ]}
          />
          <Input
            label={language === 'en' ? 'Value' : 'مقدار'}
            type="number"
            value={form.value}
            onChange={(e) => setForm((prev) => ({ ...prev, value: Number(e.target.value) }))}
          />
          <Input
            label={language === 'en' ? 'Priority' : 'اولویت'}
            type="number"
            value={form.priority}
            onChange={(e) => setForm((prev) => ({ ...prev, priority: Number(e.target.value) }))}
          />
          <div className="flex gap-2 pt-4">
            <Button variant="outline" fullWidth onClick={() => setShowModal(false)}>
              {t('common.cancel')}
            </Button>
            <Button fullWidth onClick={handleSave}>
              {t('common.save')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
