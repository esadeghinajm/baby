'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { MessageCircle, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/cn';

const faqs = [
  {
    q: 'What payment methods do you accept?',
    qFa: 'چه روش‌های پرداختی را قبول می‌کنید؟',
    a: 'We accept ZarinPal for online payments, as well as cash on delivery for select areas.',
    aFa: 'ما زرین‌پال برای پرداخت آنلاین و همچنین پرداخت نقدی در محل تحویل برای مناطق منتخب را قبول می‌کنیم.',
  },
  {
    q: 'How long does shipping take?',
    qFa: 'مدت زمان ارسال چقدر است؟',
    a: 'Standard shipping takes 3-7 business days within Iran. Express shipping is available for 1-2 business days.',
    aFa: 'ارسال عادی ۳-۷ روز کاری در سراسر ایران است. ارسال سریع ۱-۲ روز کاری در دسترس است.',
  },
  {
    q: 'Can I return a product?',
    qFa: 'می‌توانم محصول را بازگردانم؟',
    a: 'Yes, we offer free returns within 14 days of delivery. Items must be unused and in original packaging.',
    aFa: 'بله، بازگشت رایگان تا ۱۴ روز پس از تحویل ارائه می‌شود. محصولات باید استفاده نشده و در بسته‌بندی اصلی باشند.',
  },
  {
    q: 'Are your products organic?',
    qFa: 'آیا محصولات شما ارگانیک هستند؟',
    a: 'Many of our products are GOTS-certified organic. Check individual product descriptions for details.',
    aFa: 'بسیاری از محصولات ما دارای گواهی ارگانیک GOTS هستند. برای جزئیات به توضیحات هر محصول مراجعه کنید.',
  },
];

export default function SupportPage() {
  const { language, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [ticket, setTicket] = useState({ subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Ticket:', ticket);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-nude-800 sm:text-3xl">
        {language === 'en' ? 'Support' : 'پشتیبانی'}
      </h1>

      {/* Contact Methods */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-sage-100 p-3">
            <MessageCircle className="h-5 w-5 text-sage-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-nude-800">WhatsApp</p>
            <p className="text-xs text-nude-500">+98 912 345 6789</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-nude-100 p-3">
            <Phone className="h-5 w-5 text-nude-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-nude-800">{language === 'en' ? 'Phone' : 'تلفن'}</p>
            <p className="text-xs text-nude-500">+98 21 1234 5678</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-cream-100 p-3">
            <Mail className="h-5 w-5 text-cream-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-nude-800">Email</p>
            <p className="text-xs text-nude-500">hello@babaandbabe.com</p>
          </div>
        </Card>
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-nude-800">
          {language === 'en' ? 'Frequently Asked Questions' : 'سوالات متداول'}
        </h2>
        <div className="mt-4 space-y-2">
          {faqs.map((faq, idx) => (
            <Card key={idx} padding="sm">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-sm font-medium text-nude-800">
                  {language === 'en' ? faq.q : faq.qFa}
                </span>
                {openFaq === idx ? (
                  <ChevronUp className="h-4 w-4 text-nude-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-nude-400" />
                )}
              </button>
              {openFaq === idx && (
                <p className="mt-3 text-sm leading-relaxed text-nude-600">
                  {language === 'en' ? faq.a : faq.aFa}
                </p>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Ticket Form */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-nude-800">
          {language === 'en' ? 'Submit a Ticket' : 'ارسال تیکت'}
        </h2>
        {submitted ? (
          <Card className="mt-4 text-center">
            <p className="text-sage-600">
              {language === 'en'
                ? 'Your ticket has been submitted. We will respond within 24 hours.'
                : 'تیکت شما ثبت شد. ظرف ۲۴ ساعت پاسخ خواهیم داد.'}
            </p>
          </Card>
        ) : (
          <form onSubmit={handleSubmitTicket} className="mt-4 space-y-4">
            <Input
              label={language === 'en' ? 'Subject' : 'موضوع'}
              value={ticket.subject}
              onChange={(e) => setTicket((prev) => ({ ...prev, subject: e.target.value }))}
              placeholder={language === 'en' ? 'How can we help?' : 'چگونه می‌توانیم کمک کنیم؟'}
            />
            <Textarea
              label={language === 'en' ? 'Message' : 'پیام'}
              value={ticket.message}
              onChange={(e) => setTicket((prev) => ({ ...prev, message: e.target.value }))}
              placeholder={language === 'en' ? 'Describe your issue...' : 'مشکل خود را توضیح دهید...'}
            />
            <Button type="submit">
              {language === 'en' ? 'Submit Ticket' : 'ارسال تیکت'}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}
