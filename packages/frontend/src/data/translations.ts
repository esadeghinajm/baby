import type { TranslationMap } from '@/types';

const fa: TranslationMap = {
  nav: {
    home: 'خانه',
    categories: 'دسته‌بندی‌ها',
    cart: 'سبد خرید',
    support: 'پشتیبانی',
    products: 'محصولات',
    admin: 'پنل مدیریت',
    orders: 'سفارش‌ها',
    discounts: 'تخفیف‌ها',
    inventory: 'موجودی',
    login: 'ورود',
    profile: 'پروفایل',
  },
  hero: {
    title: 'آغاز زیبا',
    subtitle: 'انتخابی مینیمال برای اولین سال زندگی',
    cta: 'مشاهده محصولات',
    trust: 'محصولات ارگانیک و دست‌ساز با عشق',
  },
  product: {
    addToCart: 'افزودن به سبد خرید',
    notifyMe: 'به من اطلاع بده',
    soldOut: 'ناموجود',
    inStock: 'موجود',
    onlyLeft: 'تنها {count} عدد باقی‌مانده',
    selectColor: 'انتخاب رنگ',
    description: 'توضیحات',
    details: 'جزئیات',
    material: 'جنس',
    careInstructions: 'نحوه مراقبت',
    relatedProducts: 'محصولات مرتبط',
    price: 'قیمت',
    discount: 'تخفیف',
    filter: {
      title: 'فیلتر محصولات',
      ageStage: 'مرحله سنی',
      category: 'دسته‌بندی',
      milestone: 'نقاط عطف حسی',
      priceRange: 'محدوده قیمت',
      sortBy: 'مرتب‌سازی',
      newest: 'جدیدترین',
      priceLow: 'ارزان‌ترین',
      priceHigh: 'گران‌ترین',
      clear: 'حذف فیلترها',
    },
  },
  cart: {
    title: 'سبد خرید',
    empty: 'سبد خرید شما خالی است',
    emptyHint: 'محصولات زیبای ما را مشاهده کنید',
    total: 'مجموع',
    discount: 'تخفیف',
    finalTotal: 'قابل پرداخت',
    checkout: 'تسویه حساب',
    giftWrap: 'بسته‌بندی کادویی',
    giftNote: 'متن کارت هدیه (اختیاری)',
    giftNotePlaceholder: 'پیام خود را برای گیرنده هدیه بنویسید...',
    continueShopping: 'ادامه خرید',
    remove: 'حذف',
    quantity: 'تعداد',
  },
  checkout: {
    title: 'تسویه حساب',
    step1: 'شماره موبایل',
    step2: 'کد تایید',
    step3: 'اطلاعات مشتری',
    step4: 'پرداخت',
    phoneLabel: 'شماره موبایل',
    phonePlaceholder: 'مثال: ۰۹۱۲۳۴۵۶۷۸۹',
    sendCode: 'ارسال کد',
    verifyCode: 'کد تایید',
    verifyPlaceholder: 'کد ۶ رقمی را وارد کنید',
    verify: 'تایید',
    resend: 'ارسال مجدد',
    resendIn: '{seconds} ثانیه تا ارسال مجدد',
    firstName: 'نام',
    lastName: 'نام خانوادگی',
    address: 'آدرس',
    postalCode: 'کد پستی',
    childName: 'نام کودک',
    childGender: 'جنسیت کودک',
    relationship: 'نسبت با کودک',
    parent: 'والد',
    relative: 'خویشاوند',
    friend: 'دوست',
    boy: 'پسر',
    girl: 'دختر',
    neutral: 'خنثی',
    next: 'مرحله بعد',
    back: 'مرحله قبل',
    submit: 'ثبت سفارش',
    success: 'سفارش شما با موفقیت ثبت شد!',
    giftWrapOption: 'بسته‌بندی کادویی',
    giftNoteLabel: 'متن کارت هدیه',
  },
  footer: {
    rights: 'تمام حقوق محفوظ است',
    about: 'درباره ما',
    contact: 'تماس با ما',
    faq: 'سوالات متداول',
    shipping: 'حمل و نقل',
    returns: 'بازگشت کالا',
    privacy: 'حریم خصوصی',
    language: 'زبان',
  },
  admin: {
    dashboard: 'داشبورد',
    products: 'مدیریت محصولات',
    categories: 'دسته‌بندی‌ها',
    orders: 'سفارش‌ها',
    discounts: 'تخفیف‌ها',
    inventory: 'موجودی',
    tickets: 'تیکت‌ها',
    newProduct: 'محصول جدید',
    editProduct: 'ویرایش محصول',
    orderStatus: {
      'pending-payment': 'در انتظار پرداخت',
      processing: 'در حال پردازش',
      shipped: 'ارسال شده',
      delivered: 'تحویل شده',
      cancelled: 'لغو شده',
      returned: 'مرجوع شده',
    },
  },
  common: {
    loading: 'در حال بارگذاری...',
    error: 'خطا',
    retry: 'تلاش مجدد',
    save: 'ذخیره',
    cancel: 'انصراف',
    delete: 'حذف',
    edit: 'ویرایش',
    create: 'ایجاد',
    search: 'جستجو',
    noResults: 'نتیجه‌ای یافت نشد',
    back: 'بازگشت',
    confirm: 'تایید',
    close: 'بستن',
  },
};

export const translations: Record<string, TranslationMap> = { fa };

export function t(key: string, lang: 'en' | 'fa'): string {
  if (lang === 'en') {
    return key.split('.').pop() || key;
  }
  const keys = key.split('.');
  let result: string | TranslationMap | undefined = translations.fa;
  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k] as TranslationMap;
    } else {
      return keys.pop() || key;
    }
  }
  return typeof result === 'string' ? result : keys.pop() || key;
}
