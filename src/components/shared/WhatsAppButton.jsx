import React from 'react';

const normalizeNumber = (num) => {
  const cleaned = String(num).replace(/[^0-9+]/g, '');
  if (cleaned.startsWith('+')) return cleaned.replace('+', '');
  if (cleaned.startsWith('0')) return `92${cleaned.slice(1)}`; // assume local 0-prefixed number -> Pakistan +92
  return cleaned;
};

export default function WhatsAppButton({ phone = '+923292606743', text = '' }) {
  const phoneNormalized = normalizeNumber(phone);
  const encodedText = encodeURIComponent(text || 'Hello');
  const href = `https://wa.me/${phoneNormalized}${text ? `?text=${encodedText}` : ''}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed z-50 right-4 bottom-6 md:right-8 md:bottom-8"
    >
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 shadow-lg flex items-center justify-center transition-transform transform hover:scale-105">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8 text-white fill-current">
          <path d="M16.001 3C9.383 3 4 8.383 4 15c0 2.64.775 5.084 2.12 7.182L4 29l6.07-2.02C12.015 27.35 14.478 28 16.001 28c6.618 0 12.001-5.383 12.001-13S22.619 3 16.001 3zm6.32 18.28c-.3.84-1.72 1.6-2.44 1.74-.66.12-1.48.17-5.18-.99-4.43-1.34-7.3-5.3-7.48-5.53-.18-.23-1.43-1.76-1.43-3.36 0-1.6.85-2.39 1.15-2.7.3-.31.66-.39.88-.39.23 0 .46 0 .66 0 .22.01.51-.08.79.6.28.68.95 2.34 1.03 2.51.08.18.13.39.02.62-.11.23-.16.39-.33.6-.17.22-.36.49-.51.66-.15.16-.31.34-.14.66.17.31.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.44.3.14.47.12.78-.07.31-.18 1.98-.92 2.31-1.03.33-.1.54-.15.78.07.24.23.85.87 1.08 1.17.23.31.38.56.23.88z" />
        </svg>
      </div>
    </a>
  );
}
