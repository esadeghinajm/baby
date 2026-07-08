'use client';

import { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { cn } from '@/lib/cn';

const SUPPORT_NUMBER = '989123456789';
const WHATSAPP_NUMBER = '989123456789';

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6">
      {open && (
        <div className="mb-4 animate-scale-in space-y-2">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-[#25D366] px-4 py-3 text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium">WhatsApp</span>
          </a>
          <a
            href={`tel:+${SUPPORT_NUMBER}`}
            className="flex items-center gap-3 rounded-xl bg-nude-600 px-4 py-3 text-white shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="h-5 w-5" />
            <span className="text-sm font-medium">Call Us</span>
          </a>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all',
          'hover:scale-105 active:scale-95',
          open ? 'bg-nude-700 text-white' : 'bg-sage-500 text-white'
        )}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
