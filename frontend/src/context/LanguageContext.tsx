'use client';

import { createContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Language } from '@/types';
import { translations as faTranslationsRaw } from '@/data/translations';
const faNested = faTranslationsRaw.fa as unknown as Record<string, unknown>;

interface LanguageContextType {
  language: Language;
  dir: 'ltr' | 'rtl';
  fontClass: string;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  dir: 'ltr',
  fontClass: 'font-sans',
  setLanguage: () => {},
  t: (key: string) => key,
});

function flattenTranslations(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  let result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      result = { ...result, ...flattenTranslations(value as Record<string, unknown>, fullKey) };
    } else if (typeof value === 'string') {
      result[fullKey] = value;
    }
  }
  return result;
}

const enTranslations: Record<string, string> = {
  'nav.home': 'Home', 'nav.categories': 'Categories', 'nav.cart': 'Cart', 'nav.support': 'Support',
  'nav.products': 'Products', 'nav.admin': 'Admin', 'nav.orders': 'Orders', 'nav.discounts': 'Discounts',
  'nav.inventory': 'Inventory', 'nav.login': 'Login', 'nav.profile': 'Profile',
  'hero.title': 'Beautiful Beginnings', 'hero.subtitle': 'Minimalist essentials for the first year',
  'hero.cta': 'Shop Collection', 'hero.trust': 'Organic & handcrafted with love',
  'hero.curated': 'Curated for You', 'hero.forStage': 'For {stage}',
  'hero.shopByCategory': 'Shop by Category',
  'product.addToCart': 'Add to Cart', 'product.notifyMe': 'Notify Me', 'product.soldOut': 'Sold Out',
  'product.inStock': 'In Stock', 'product.onlyLeft': 'Only {count} left', 'product.selectColor': 'Select Color',
  'product.description': 'Description', 'product.details': 'Details', 'product.material': 'Material',
  'product.careInstructions': 'Care Instructions', 'product.relatedProducts': 'You May Also Like',
  'product.price': 'Price', 'product.discount': 'Discount', 'product.new': 'New', 'product.sale': 'Sale',
  'product.newArrival': 'New Arrival', 'product.wishlist': 'Wishlist',
  'product.allAges': 'All Ages', 'product.allMilestones': 'All Milestones', 'product.count': '{count} products',
  'product.category.clothing': 'Clothing', 'product.category.toys': 'Toys', 'product.category.feeding': 'Feeding',
  'product.category.nursery': 'Nursery', 'product.category.bath': 'Bath', 'product.category.gifts': 'Gifts',
  'product.filter.title': 'Filter Products', 'product.filter.ageStage': 'Age Stage',
  'product.filter.category': 'Category', 'product.filter.milestone': 'Sensory Milestone',
  'product.filter.priceRange': 'Price Range', 'product.filter.sortBy': 'Sort By',
  'product.filter.newest': 'Newest', 'product.filter.priceLow': 'Price: Low to High',
  'product.filter.priceHigh': 'Price: High to Low', 'product.filter.clear': 'Clear Filters',
  'cart.title': 'Shopping Cart', 'cart.empty': 'Your cart is empty',
  'cart.emptyHint': 'Browse our beautiful collection', 'cart.total': 'Total', 'cart.discount': 'Discount',
  'cart.finalTotal': 'Final Total', 'cart.checkout': 'Checkout', 'cart.giftWrap': 'Gift Wrap',
  'cart.giftNote': 'Gift Card Message',
  'cart.giftNotePlaceholder': 'Write your message for the recipient...',
  'cart.continueShopping': 'Continue Shopping', 'cart.remove': 'Remove', 'cart.quantity': 'Qty',
  'checkout.title': 'Checkout', 'checkout.step1': 'Mobile Number', 'checkout.step2': 'Verification Code',
  'checkout.step3': 'Personal Info', 'checkout.step4': 'Payment',
  'checkout.phoneLabel': 'Mobile Number', 'checkout.phonePlaceholder': 'e.g. 09123456789',
  'checkout.sendCode': 'Send Code', 'checkout.verifyCode': 'Verification Code',
  'checkout.verifyPlaceholder': 'Enter 6-digit code', 'checkout.verify': 'Verify',
  'checkout.resend': 'Resend', 'checkout.resendIn': '{seconds}s until resend',
  'checkout.firstName': 'First Name', 'checkout.lastName': 'Last Name', 'checkout.address': 'Address',
  'checkout.postalCode': 'Postal Code', 'checkout.childName': "Child's Name",
  'checkout.childGender': "Child's Gender", 'checkout.relationship': 'Relationship to Child',
  'checkout.parent': 'Parent', 'checkout.relative': 'Relative', 'checkout.friend': 'Friend',
  'checkout.boy': 'Boy', 'checkout.girl': 'Girl', 'checkout.neutral': 'Neutral',
  'checkout.next': 'Next', 'checkout.back': 'Back', 'checkout.submit': 'Place Order',
  'checkout.success': 'Order placed successfully!', 'checkout.giftWrapOption': 'Gift Wrap Option',
  'checkout.giftNoteLabel': 'Gift Card Note',
  'footer.rights': 'All rights reserved', 'footer.about': 'About Us', 'footer.contact': 'Contact Us',
  'footer.faq': 'FAQ', 'footer.shipping': 'Shipping', 'footer.returns': 'Returns',
  'footer.privacy': 'Privacy', 'footer.language': 'Language',
  'footer.tagline': 'Curating the finest minimalist essentials for your baby\'s first year. Organic, sustainable, beautiful.',
  'footer.madeWith': 'Made with',
  'admin.dashboard': 'Dashboard', 'admin.products': 'Products', 'admin.categories': 'Categories',
  'admin.orders': 'Orders', 'admin.discounts': 'Discounts', 'admin.inventory': 'Inventory',
  'admin.tickets': 'Tickets', 'admin.newProduct': 'New Product', 'admin.editProduct': 'Edit Product',
  'admin.orderStatus.pending-payment': 'Pending Payment', 'admin.orderStatus.processing': 'Processing',
  'admin.orderStatus.shipped': 'Shipped', 'admin.orderStatus.delivered': 'Delivered',
  'admin.orderStatus.cancelled': 'Cancelled', 'admin.orderStatus.returned': 'Returned',
  'common.loading': 'Loading...', 'common.error': 'Error', 'common.retry': 'Retry', 'common.save': 'Save',
  'common.cancel': 'Cancel', 'common.delete': 'Delete', 'common.edit': 'Edit', 'common.create': 'Create',
  'common.search': 'Search', 'common.noResults': 'No results found', 'common.back': 'Back',
  'common.confirm': 'Confirm', 'common.close': 'Close',
  'support.title': 'Support', 'support.whatsapp': 'WhatsApp', 'support.phone': 'Phone', 'support.email': 'Email',
  'support.faq': 'Frequently Asked Questions', 'support.submitTicket': 'Submit a Ticket',
  'support.ticketSuccess': 'Your ticket has been submitted. We will respond within 24 hours.',
  'support.subject': 'Subject', 'support.subjectPlaceholder': 'How can we help?',
  'support.message': 'Message', 'support.messagePlaceholder': 'Describe your issue...', 'support.submit': 'Submit Ticket',
  'admin.tracking': 'Tracking:', 'admin.trackingPlaceholder': 'Tracking code...', 'admin.ship': 'Ship',
  'trust.organic': '100% Organic', 'trust.organicDesc': 'GOTS certified organic materials',
  'trust.handcrafted': 'Handcrafted', 'trust.handcraftedDesc': 'Made with love and attention',
  'trust.shipping': 'Free Shipping', 'trust.shippingDesc': 'On orders over 2,000,000 Toman',
  'admin.totalProducts': 'Total Products', 'admin.totalStock': 'Total Stock', 'admin.outOfStock': 'Out of Stock',
  'admin.inventoryValue': 'Inventory Value', 'admin.productInventory': 'Product Inventory',
  'admin.product': 'Product', 'admin.price': 'Price', 'admin.stock': 'Stock', 'admin.status': 'Status',
  'admin.lowStock': 'Low Stock', 'admin.inStock': 'In Stock',
  'admin.addDiscount': 'Add Discount', 'admin.active': 'Active', 'admin.inactive': 'Inactive',
  'admin.permanent': 'Permanent', 'admin.editDiscount': 'Edit Discount', 'admin.newDiscount': 'New Discount',
  'admin.name': 'Name', 'admin.scope': 'Scope', 'admin.type': 'Type', 'admin.value': 'Value',
  'admin.priority': 'Priority', 'admin.percentage': 'Percentage', 'admin.fixedAmount': 'Fixed Amount',
  'admin.global': 'Global', 'admin.addCategory': 'Add Category', 'admin.slug': 'Slug', 'admin.order': 'Order',
  'admin.actions': 'Actions', 'admin.editCategory': 'Edit Category', 'admin.newCategory': 'New Category',
  'admin.nameEn': 'Name (English)', 'admin.nameFa': 'Name (Persian)', 'admin.descEn': 'Description (English)',
  'admin.allInventory': 'All Products Inventory', 'admin.lowStockItems': 'Low Stock Items',
};

const faFlattened = flattenTranslations(faNested);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = localStorage.getItem('baby-lang') as Language | null;
    if (stored && (stored === 'en' || stored === 'fa')) {
      setLanguageState(stored);
    } else {
      const browserLang = navigator.language;
      if (browserLang.startsWith('fa')) {
        setLanguageState('fa');
      }
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('baby-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  }, [language]);

  const t = useCallback(
    (key: string): string => {
      if (language === 'en') {
        return enTranslations[key] || key.split('.').pop() || key;
      }
      return faFlattened[key] || key.split('.').pop() || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir: language === 'fa' ? 'rtl' : 'ltr',
        fontClass: language === 'fa' ? 'font-vazir' : 'font-sans',
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
