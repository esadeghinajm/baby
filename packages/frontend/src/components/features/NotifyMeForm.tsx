'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useLanguage } from '@/hooks/useLanguage';
import type { OutOfStockNotification } from '@/types';

interface NotifyMeFormProps {
  productId: string;
  onNotify: (notification: OutOfStockNotification) => void;
}

export function NotifyMeForm({ productId, onNotify }: NotifyMeFormProps) {
  const { language, t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const notification: OutOfStockNotification = {
      id: `notif-${Date.now()}`,
      productId,
      phone,
      createdAt: new Date().toISOString(),
      notified: false,
    };
    onNotify(notification);
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <p className="text-sm text-sage-600">
        {language === 'en'
          ? 'We\'ll notify you when this item is back in stock!'
          : 'وقتی این محصول موجود شد به شما اطلاع می‌دهیم!'}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="tel"
        placeholder={t('checkout.phonePlaceholder')}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" loading={loading} size="md">
        {t('product.notifyMe')}
      </Button>
    </form>
  );
}
