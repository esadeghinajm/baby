'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Plus, Pencil, Trash2, RotateCcw } from 'lucide-react';
import { getProducts, addProduct, updateProduct, deleteProduct, resetProducts } from '@/lib/productStore';
import { generateId } from '@/lib/utils';
import type { Product, AgeStage, SensoryMilestone, ProductCategory, ProductImage, ProductColor } from '@/types';

const categories: { id: string; nameEn: string; nameFa: string }[] = [
  { id: 'cat-1', nameEn: 'Clothing', nameFa: 'لباس' },
  { id: 'cat-2', nameEn: 'Toys', nameFa: 'اسباب‌بازی' },
  { id: 'cat-3', nameEn: 'Feeding', nameFa: 'تغذیه' },
  { id: 'cat-4', nameEn: 'Nursery', nameFa: 'سیسمونی' },
  { id: 'cat-5', nameEn: 'Bath', nameFa: 'حمام' },
  { id: 'cat-6', nameEn: 'Gifts', nameFa: 'هدیه' },
];

const ageStages: { id: AgeStage; nameEn: string; nameFa: string }[] = [
  { id: '0-3m', nameEn: '0-3 months', nameFa: '۰-۳ ماه' },
  { id: '3-6m', nameEn: '3-6 months', nameFa: '۳-۶ ماه' },
  { id: '6-9m', nameEn: '6-9 months', nameFa: '۶-۹ ماه' },
  { id: '9-12m', nameEn: '9-12 months', nameFa: '۹-۱۲ ماه' },
];

const milestones: { id: SensoryMilestone; nameEn: string; nameFa: string }[] = [
  { id: 'teething', nameEn: 'Teething', nameFa: 'دندان‌گیری' },
  { id: 'sleeping', nameEn: 'Sleeping', nameFa: 'خواب' },
  { id: 'motor-skills', nameEn: 'Motor Skills', nameFa: 'مهارت حرکتی' },
  { id: 'visual', nameEn: 'Visual', nameFa: 'بینایی' },
  { id: 'auditory', nameEn: 'Auditory', nameFa: 'شنوایی' },
  { id: 'tactile', nameEn: 'Tactile', nameFa: 'لامسه' },
];

const emptyForm = {
  name: '', nameFa: '',
  description: '', descriptionFa: '',
  price: '', comparePrice: '', stock: '',
  categoryId: 'cat-1',
  material: '', materialFa: '',
  careInstructions: '', careInstructionsFa: '',
  images: [] as { url: string; alt: string }[],
  colors: [] as { hex: string; name: string; nameFa: string }[],
  ageStages: [] as AgeStage[],
  sensoryMilestones: [] as SensoryMilestone[],
  tags: '',
  featured: false,
  newArrival: false,
};

type FormData = typeof emptyForm;

export default function AdminProductsPage() {
  const { language, t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [colorHex, setColorHex] = useState('#');
  const [colorName, setColorName] = useState('');
  const [colorNameFa, setColorNameFa] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const refresh = () => setProducts(getProducts());

  const setField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const openNew = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setForm({
      name: p.name, nameFa: p.nameFa,
      description: p.description, descriptionFa: p.descriptionFa,
      price: String(p.price), comparePrice: p.comparePrice ? String(p.comparePrice) : '',
      stock: String(p.stock), categoryId: p.categoryId,
      material: p.material || '', materialFa: p.materialFa || '',
      careInstructions: p.careInstructions || '', careInstructionsFa: p.careInstructionsFa || '',
      images: p.images.map((i) => ({ url: i.url, alt: i.alt })),
      colors: p.colors.map((c) => ({ hex: c.hex, name: c.name, nameFa: c.nameFa })),
      ageStages: [...p.ageStages], sensoryMilestones: [...p.sensoryMilestones],
      tags: p.tags.join(', '),
      featured: p.featured, newArrival: p.newArrival,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) return;
    const now = new Date().toISOString();
    const product: Product = {
      id: editingProduct?.id || `prod-${generateId()}`,
      name: form.name, nameFa: form.nameFa || form.name,
      description: form.description, descriptionFa: form.descriptionFa || form.description,
      price: Number(form.price),
      comparePrice: form.comparePrice ? Number(form.comparePrice) : undefined,
      stock: Number(form.stock) || 0,
      images: form.images.map((i, idx) => ({
        id: `img-${generateId()}-${idx}`,
        url: i.url,
        alt: i.alt || form.name,
      })),
      colors: form.colors,
      categoryId: form.categoryId,
      ageStages: form.ageStages,
      sensoryMilestones: form.sensoryMilestones,
      tags: form.tags ? form.tags.split(',').map((s) => s.trim()).filter(Boolean) : [],
      material: form.material || undefined,
      materialFa: form.materialFa || undefined,
      careInstructions: form.careInstructions || undefined,
      careInstructionsFa: form.careInstructionsFa || undefined,
      featured: form.featured,
      newArrival: form.newArrival,
      createdAt: editingProduct?.createdAt || now,
    };
    if (editingProduct) {
      updateProduct(product);
    } else {
      addProduct(product);
    }
    refresh();
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    refresh();
    setConfirmDelete(null);
  };

  const handleReset = () => {
    if (confirm(t('common.confirm'))) {
      resetProducts();
      refresh();
    }
  };

  const addImage = () => {
    if (!imageUrl) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { url: imageUrl, alt: imageAlt }],
    }));
    setImageUrl('');
    setImageAlt('');
  };

  const removeImage = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const addColor = () => {
    if (!colorHex || !colorName) return;
    setForm((prev) => ({
      ...prev,
      colors: [...prev.colors, { hex: colorHex, name: colorName, nameFa: colorNameFa || colorName }],
    }));
    setColorHex('#');
    setColorName('');
    setColorNameFa('');
  };

  const removeColor = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== idx),
    }));
  };

  const toggleAgeStage = (stage: AgeStage) => {
    setForm((prev) => ({
      ...prev,
      ageStages: prev.ageStages.includes(stage)
        ? prev.ageStages.filter((s) => s !== stage)
        : [...prev.ageStages, stage],
    }));
  };

  const toggleMilestone = (ms: SensoryMilestone) => {
    setForm((prev) => ({
      ...prev,
      sensoryMilestones: prev.sensoryMilestones.includes(ms)
        ? prev.sensoryMilestones.filter((m) => m !== ms)
        : [...prev.sensoryMilestones, ms],
    }));
  };

  const totalStock = products.reduce((s, p) => s + p.stock, 0);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-nude-800">{t('admin.products')}</h1>
          <p className="mt-1 text-sm text-nude-500">
            {products.length} {language === 'en' ? 'products' : 'محصول'} · {totalStock} {language === 'en' ? 'in stock' : 'موجودی'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
          <Button onClick={openNew} size="sm">
            <Plus className="h-4 w-4" />
            {t('admin.newProduct')}
          </Button>
        </div>
      </div>

      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-nude-200 text-nude-500">
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Product' : 'محصول'}</th>
                <th className="px-4 py-3 font-medium">{t('admin.price')}</th>
                <th className="px-4 py-3 font-medium">{t('admin.stock')}</th>
                <th className="px-4 py-3 font-medium">{language === 'en' ? 'Category' : 'دسته'}</th>
                <th className="px-4 py-3 font-medium">{t('admin.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => (
                <tr key={product.id} className="border-b border-nude-100 hover:bg-nude-50">
                  <td className="px-4 py-3 text-nude-400">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-nude-100">
                        {product.images[0] ? (
                          <img src={product.images[0].url} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full bg-nude-200" />
                        )}
                      </div>
                      <div>
                        <span className="font-medium text-nude-800">
                          {language === 'en' ? product.name : product.nameFa}
                        </span>
                        {product.newArrival && (
                          <span className="ml-2 rounded-full bg-sage-100 px-2 py-0.5 text-xs text-sage-700">
                            {t('product.new')}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-nude-600">
                    {product.price.toLocaleString()} {language === 'en' ? 'T' : 'تومان'}
                    {product.comparePrice && (
                      <span className="ml-1 text-xs text-nude-400 line-through">
                        {product.comparePrice.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={product.stock === 0 ? 'text-red-500 font-medium' : product.stock <= 5 ? 'text-orange-500' : 'text-nude-600'}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-nude-600">
                    {categories.find((c) => c.id === product.categoryId)?.[language === 'en' ? 'nameEn' : 'nameFa'] || product.categoryId}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => openEdit(product)}
                        className="rounded-lg p-2 text-nude-500 hover:bg-nude-100 hover:text-nude-700"
                        title={t('common.edit')}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(product.id)}
                        className="rounded-lg p-2 text-nude-500 hover:bg-red-50 hover:text-red-500"
                        title={t('common.delete')}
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

      {/* Confirm Delete Modal */}
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title={t('common.confirm')}>
        <p className="text-sm text-nude-600 mb-4">
          {language === 'en' ? 'Are you sure you want to delete this product?' : 'آیا از حذف این محصول مطمئن هستید؟'}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" fullWidth onClick={() => setConfirmDelete(null)}>
            {t('common.cancel')}
          </Button>
          <Button fullWidth variant="danger" onClick={() => confirmDelete && handleDelete(confirmDelete)}>
            {t('common.delete')}
          </Button>
        </div>
      </Modal>

      {/* Add/Edit Product Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingProduct ? t('admin.editProduct') : t('admin.newProduct')}
      >
        <div className="max-h-[70vh] overflow-y-auto space-y-4">
          {/* Names */}
          <Input
            label={language === 'en' ? 'Product Name (English) *' : 'نام محصول (انگلیسی) *'}
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            placeholder="e.g. Organic Muslin Swaddle"
          />
          <Input
            label={language === 'en' ? 'Product Name (Persian)' : 'نام محصول (فارسی)'}
            value={form.nameFa}
            onChange={(e) => setField('nameFa', e.target.value)}
            placeholder="مثلاً ست قنداق موسلین ارگانیک"
          />

          {/* Descriptions */}
          <Textarea
            label={language === 'en' ? 'Description (English)' : 'توضیحات (انگلیسی)'}
            value={form.description}
            onChange={(e) => setField('description', e.target.value)}
          />
          <Textarea
            label={language === 'en' ? 'Description (Persian)' : 'توضیحات (فارسی)'}
            value={form.descriptionFa}
            onChange={(e) => setField('descriptionFa', e.target.value)}
          />

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-3">
            <Input
              label={language === 'en' ? 'Price (Toman) *' : 'قیمت (تومان) *'}
              type="number"
              value={form.price}
              onChange={(e) => setField('price', e.target.value)}
              placeholder="850000"
            />
            <Input
              label={language === 'en' ? 'Compare Price' : 'قیمت قبل'}
              type="number"
              value={form.comparePrice}
              onChange={(e) => setField('comparePrice', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label={language === 'en' ? 'Stock *' : 'موجودی *'}
              type="number"
              value={form.stock}
              onChange={(e) => setField('stock', e.target.value)}
              placeholder="28"
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-nude-700">
                {language === 'en' ? 'Category' : 'دسته‌بندی'}
              </label>
              <select
                value={form.categoryId}
                onChange={(e) => setField('categoryId', e.target.value)}
                className="w-full rounded-lg border border-nude-200 px-3 py-2.5 text-sm text-nude-800 focus:border-nude-400 focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {language === 'en' ? c.nameEn : c.nameFa}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Age Stages */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-nude-700">
              {language === 'en' ? 'Age Stages' : 'سن مناسب'}
            </label>
            <div className="flex flex-wrap gap-2">
              {ageStages.map((as) => (
                <button
                  key={as.id}
                  type="button"
                  onClick={() => toggleAgeStage(as.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    form.ageStages.includes(as.id)
                      ? 'bg-nude-800 text-white'
                      : 'bg-nude-100 text-nude-600 hover:bg-nude-200'
                  }`}
                >
                  {language === 'en' ? as.nameEn : as.nameFa}
                </button>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-nude-700">
              {language === 'en' ? 'Sensory Milestones' : ' milestones حسی'}
            </label>
            <div className="flex flex-wrap gap-2">
              {milestones.map((ms) => (
                <button
                  key={ms.id}
                  type="button"
                  onClick={() => toggleMilestone(ms.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    form.sensoryMilestones.includes(ms.id)
                      ? 'bg-sage-600 text-white'
                      : 'bg-nude-100 text-nude-600 hover:bg-nude-200'
                  }`}
                >
                  {language === 'en' ? ms.nameEn : ms.nameFa}
                </button>
              ))}
            </div>
          </div>

          {/* Images */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-nude-700">
              {language === 'en' ? 'Images' : 'عکس‌ها'}
            </label>
            {form.images.length > 0 && (
              <div className="mb-2 grid grid-cols-4 gap-2">
                {form.images.map((img, idx) => (
                  <div key={idx} className="group relative aspect-square overflow-hidden rounded-lg bg-nude-100">
                    <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                    <button
                      onClick={() => removeImage(idx)}
                      className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/images/products/product-1.jpg"
                className="flex-1"
              />
              <Input
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Alt text"
                className="w-40"
              />
              <Button size="sm" onClick={addImage} type="button">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Colors */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-nude-700">
              {language === 'en' ? 'Colors' : 'رنگ‌ها'}
            </label>
            {form.colors.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-2">
                {form.colors.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 rounded-full bg-nude-100 px-2 py-1">
                    <span className="h-4 w-4 rounded-full border border-nude-300" style={{ backgroundColor: c.hex }} />
                    <span className="text-xs text-nude-600">{c.name}</span>
                    <button onClick={() => removeColor(idx)} className="text-nude-400 hover:text-red-500">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2 items-end">
              <input
                type="color"
                value={colorHex}
                onChange={(e) => setColorHex(e.target.value)}
                className="h-10 w-10 rounded border border-nude-200 cursor-pointer"
              />
              <Input value={colorName} onChange={(e) => setColorName(e.target.value)} placeholder="Color name" className="flex-1" />
              <Input value={colorNameFa} onChange={(e) => setColorNameFa(e.target.value)} placeholder="نام رنگ" className="w-32" />
              <Button size="sm" onClick={addColor} type="button">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Material */}
          <div className="grid grid-cols-2 gap-3">
            <Input label="Material (EN)" value={form.material} onChange={(e) => setField('material', e.target.value)} />
            <Input label="ماده (FA)" value={form.materialFa} onChange={(e) => setField('materialFa', e.target.value)} />
          </div>

          {/* Tags */}
          <Input
            label={language === 'en' ? 'Tags (comma separated)' : 'تگ‌ها (با کاما جدا کنید)'}
            value={form.tags}
            onChange={(e) => setField('tags', e.target.value)}
            placeholder="organic, cotton, gift"
          />

          {/* Toggles */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setField('featured', e.target.checked)}
                className="h-4 w-4 rounded border-nude-300"
              />
              <span className="text-sm text-nude-700">{language === 'en' ? 'Featured' : 'ویژه'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.newArrival}
                onChange={(e) => setField('newArrival', e.target.checked)}
                className="h-4 w-4 rounded border-nude-300"
              />
              <span className="text-sm text-nude-700">{language === 'en' ? 'New Arrival' : 'جدید'}</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t border-nude-200 mt-4">
          <Button variant="outline" fullWidth onClick={() => setShowModal(false)}>
            {t('common.cancel')}
          </Button>
          <Button fullWidth onClick={handleSave} disabled={!form.name || !form.price}>
            {editingProduct ? t('common.save') : t('admin.newProduct')}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
