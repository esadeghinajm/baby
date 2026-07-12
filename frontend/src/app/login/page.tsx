'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LogIn, Eye, EyeOff, ShieldAlert } from 'lucide-react';

const ADMIN_USERNAME = '09368298996';
const ADMIN_PASSWORD = 'En@13941119';

export default function LoginPage() {
  const { language, t, dir } = useLanguage();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError(language === 'en' ? 'Please fill in all fields.' : 'لطفاً همه فیلدها را پر کنید.');
      return;
    }

    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      localStorage.setItem('mamani-admin-auth', 'true');
      router.push('/admin');
    } else {
      setError(
        language === 'en'
          ? 'Invalid username or password.'
          : 'نام کاربری یا رمز عبور اشتباه است.'
      );
    }

    setLoading(false);
  };

  const isRtl = dir === 'rtl';

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-nude-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-nude-100">
              <ShieldAlert className="h-8 w-8 text-nude-500" />
            </div>
            <h1 className="text-2xl font-semibold text-nude-800">
              {language === 'en' ? 'Admin Login' : 'ورود ادمین'}
            </h1>
            <p className="mt-1 text-sm text-nude-500">
              {language === 'en'
                ? 'Sign in to manage your store'
                : 'برای مدیریت فروشگاه وارد شوید'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={language === 'en' ? 'Username' : 'نام کاربری'}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={language === 'en' ? 'Enter your username' : 'نام کاربری خود را وارد کنید'}
              dir="ltr"
              autoFocus
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-nude-700">
                {language === 'en' ? 'Password' : 'رمز عبور'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={language === 'en' ? 'Enter your password' : 'رمز عبور خود را وارد کنید'}
                  className="w-full rounded-lg border border-nude-200 px-3 py-2.5 pr-10 text-sm text-nude-800 placeholder-nude-400 focus:border-nude-400 focus:outline-none"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-nude-400 hover:text-nude-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
                {error}
              </div>
            )}

            <Button type="submit" fullWidth size="lg" loading={loading}>
              <LogIn className="h-5 w-5" />
              {language === 'en' ? 'Sign In' : 'ورود'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
