'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { cn } from '@/lib/cn';

const steps = [
  { key: 'phone', labelKey: 'checkout.step1' },
  { key: 'otp', labelKey: 'checkout.step2' },
  { key: 'profile', labelKey: 'checkout.step3' },
  { key: 'payment', labelKey: 'checkout.step4' },
];

export function CheckoutStepper() {
  const router = useRouter();
  const { language, dir, t } = useLanguage();
  const { login, verifyOtp, completeProfile, otpSent, otpVerified, step, phone } = useAuth();
  const { items, finalTotal, clearCart } = useCart();

  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    postalCode: '',
    childName: '',
    childGender: '',
    relationship: '',
  });
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const currentStepIndex = steps.findIndex((s) => s.key === step);

  const handleSendOtp = async () => {
    setLoading(true);
    await login(phoneInput);
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    await verifyOtp(otpInput);
    setLoading(false);
  };

  const handleSubmitProfile = async () => {
    setLoading(true);
    await completeProfile(profileData as any);
    setLoading(false);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setOrderPlaced(true);
    setLoading(false);
    setTimeout(() => router.push('/'), 3000);
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sage-100">
          <Check className="h-10 w-10 text-sage-600" />
        </div>
        <h2 className="text-2xl font-semibold text-nude-900">{t('checkout.success')}</h2>
        <p className="mt-2 text-nude-500">
          {language === 'en'
            ? 'You will be redirected to the homepage...'
            : 'به صفحه اصلی هدایت می‌شوید...'}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Steps */}
      <div className="mb-8 flex items-center justify-center">
        {steps.map((s, idx) => (
          <div key={s.key} className="flex items-center">
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all',
                idx <= currentStepIndex
                  ? 'bg-nude-500 text-white'
                  : 'bg-nude-100 text-nude-400'
              )}
            >
              {idx < currentStepIndex ? <Check className="h-4 w-4" /> : idx + 1}
            </div>
            <span
              className={cn(
                'mx-2 text-xs font-medium',
                idx <= currentStepIndex ? 'text-nude-700' : 'text-nude-400'
              )}
            >
              {t(s.labelKey)}
            </span>
            {idx < steps.length - 1 && (
              <div
                className={cn(
                  'mx-2 h-px w-8',
                  idx < currentStepIndex ? 'bg-nude-500' : 'bg-nude-200'
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-nude-200 bg-white p-6 sm:p-8">
        {/* Step 1: Phone */}
        {step === 'phone' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-nude-900">{t('checkout.step1')}</h3>
            <Input
              label={t('checkout.phoneLabel')}
              placeholder={t('checkout.phonePlaceholder')}
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <Button
              fullWidth
              size="lg"
              onClick={handleSendOtp}
              loading={loading}
              disabled={phoneInput.length < 10}
            >
              {t('checkout.sendCode')}
            </Button>
          </div>
        )}

        {/* Step 2: OTP */}
        {step === 'otp' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-nude-900">{t('checkout.step2')}</h3>
            <p className="text-sm text-nude-500">
              {language === 'en'
                ? `Enter the 6-digit code sent to ${phone}`
                : `کد ۶ رقمی ارسال شده به ${phone} را وارد کنید`}
            </p>
            <Input
              label={t('checkout.verifyCode')}
              placeholder={t('checkout.verifyPlaceholder')}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              maxLength={6}
            />
            <Button
              fullWidth
              size="lg"
              onClick={handleVerifyOtp}
              loading={loading}
              disabled={otpInput.length < 6}
            >
              {t('checkout.verify')}
            </Button>
          </div>
        )}

        {/* Step 3: Profile */}
        {step === 'profile' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-nude-900">{t('checkout.step3')}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label={t('checkout.firstName')}
                value={profileData.firstName}
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, firstName: e.target.value }))
                }
              />
              <Input
                label={t('checkout.lastName')}
                value={profileData.lastName}
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, lastName: e.target.value }))
                }
              />
            </div>
            <Input
              label={t('checkout.address')}
              value={profileData.address}
              onChange={(e) =>
                setProfileData((prev) => ({ ...prev, address: e.target.value }))
              }
            />
            <Input
              label={t('checkout.postalCode')}
              value={profileData.postalCode}
              onChange={(e) =>
                setProfileData((prev) => ({ ...prev, postalCode: e.target.value }))
              }
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label={t('checkout.childName')}
                value={profileData.childName}
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, childName: e.target.value }))
                }
              />
              <Select
                label={t('checkout.childGender')}
                value={profileData.childGender}
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, childGender: e.target.value }))
                }
                options={[
                  { value: 'boy', label: t('checkout.boy') },
                  { value: 'girl', label: t('checkout.girl') },
                  { value: 'neutral', label: t('checkout.neutral') },
                ]}
              />
            </div>
            <Select
              label={t('checkout.relationship')}
              value={profileData.relationship}
              onChange={(e) =>
                setProfileData((prev) => ({ ...prev, relationship: e.target.value }))
              }
              options={[
                { value: 'parent', label: t('checkout.parent') },
                { value: 'relative', label: t('checkout.relative') },
                { value: 'friend', label: t('checkout.friend') },
              ]}
              placeholder={t('checkout.relationship')}
            />
            <Button
              fullWidth
              size="lg"
              onClick={handleSubmitProfile}
              loading={loading}
              disabled={!profileData.firstName || !profileData.lastName || !profileData.address}
            >
              {t('checkout.next')}
            </Button>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === 'complete' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-nude-900">{t('checkout.step4')}</h3>
            <div className="rounded-xl bg-nude-50 p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-nude-600">
                  <span>{t('cart.total')}</span>
                  <span>
                    {language === 'en'
                      ? `${finalTotal.toLocaleString()} T`
                      : `${finalTotal.toLocaleString('fa-IR')} تومان`}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-nude-900">
                  <span>{t('cart.finalTotal')}</span>
                  <span>
                    {language === 'en'
                      ? `${finalTotal.toLocaleString()} T`
                      : `${finalTotal.toLocaleString('fa-IR')} تومان`}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-sm text-nude-500">
              {language === 'en'
                ? 'You will be redirected to ZarinPal secure payment gateway.'
                : 'به درگاه امن زرین‌پال هدایت می‌شوید.'}
            </p>
            <Button fullWidth size="lg" onClick={handlePlaceOrder} loading={loading}>
              {language === 'en' ? `Pay ${finalTotal.toLocaleString()} Toman` : `پرداخت ${finalTotal.toLocaleString('fa-IR')} تومان`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
