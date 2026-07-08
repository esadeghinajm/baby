'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Plus, Pencil, Trash2, GripVertical } from 'lucide-react';
import { categories as initialCategories } from '@/data/categories';
import type { Category } from '@/types';
import { cn } from '@/lib/cn';

export default function AdminCategoriesPage() {
  const { language, t } = useLanguage();
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [showModal, setShowModal] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);

  const handleEdit = (cat: Category) => {
    setEditingCat(cat);
    setShowModal(true);
  };

  const handleNew = () => {
    setEditingCat(null);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const handleMove = (id: string, direction: 'up' | 'down') => {
    setCategories((prev) => {
      const idx = prev.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const items = [...prev];
      [items[idx], items[newIdx]] = [items[newIdx], items[idx]];
      return items.map((c, i) => ({ ...c, order: i + 1 }));
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-nude-800">{t('admin.categories')}</h1>
        <Button onClick={handleNew} size="sm">
          <Plus className="h-4 w-4" />
          {language === 'en' ? 'Add Category' : 'افزودن دسته'}
        </Button>
      </div>

      <Card padding="none">
        <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-nude-200 text-nude-500">
                <th className="px-4 py-3 w-10"></th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Category' : 'دسته'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Slug' : 'اسلاگ'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Order' : 'ترتیب'}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Actions' : 'عملیات'}</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
                <tr key={cat.id} className="border-b border-nude-100 hover:bg-nude-50">
                  <td className="px-4 py-3">
                    <GripVertical className="h-4 w-4 text-nude-300 cursor-grab" />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-nude-800">
                      {language === 'en' ? cat.name : cat.nameFa}
                    </span>
                    <p className="text-xs text-nude-500">{cat.description.substring(0, 60)}...</p>
                  </td>
                  <td className="px-4 py-3 text-nude-600">{cat.slug}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMove(cat.id, 'up')}
                        className="rounded p-1 text-nude-400 hover:text-nude-600"
                      >
                        ↑
                      </button>
                      <span className="text-nude-600">{cat.order}</span>
                      <button
                        onClick={() => handleMove(cat.id, 'down')}
                        className="rounded p-1 text-nude-400 hover:text-nude-600"
                      >
                        ↓
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="rounded-lg p-2 text-nude-500 hover:bg-nude-100 hover:text-nude-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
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
        title={editingCat ? (language === 'en' ? 'Edit Category' : 'ویرایش دسته') : (language === 'en' ? 'New Category' : 'دسته جدید')}
      >
        <div className="space-y-4">
          <Input label={language === 'en' ? 'Name (English)' : 'نام (انگلیسی)'} defaultValue={editingCat?.name || ''} />
          <Input label={language === 'en' ? 'Name (Persian)' : 'نام (فارسی)'} defaultValue={editingCat?.nameFa || ''} />
          <Input label={language === 'en' ? 'Slug' : 'اسلاگ'} defaultValue={editingCat?.slug || ''} />
          <Textarea label={language === 'en' ? 'Description (English)' : 'توضیحات (انگلیسی)'} defaultValue={editingCat?.description || ''} />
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
