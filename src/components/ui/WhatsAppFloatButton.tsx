"use client";

import React from "react";

const WHATSAPP_NUMBER = "8801727491402";
const DEFAULT_MESSAGE = encodeURIComponent(
  "Hello IEH Team, I would like to connect regarding your services and programs."
);

export function WhatsAppFloatButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 group">
      {/* Hover label on desktop */}
      <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#132238] text-white text-xs font-semibold shadow-lg border border-slate-700/60 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Round Sticky WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect on WhatsApp (+880 1727-491402)"
        title="Connect on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.12 28.8l6.556-1.72a12.74 12.74 0 0 0 6.328 1.676h.004c7.056 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.752-9.052A12.716 12.716 0 0 0 16.004 3.2zm7.448 18.084c-.312.88-1.824 1.68-2.52 1.788-.648.096-1.464.136-2.364-.148-.544-.176-1.244-.404-2.14-.792-3.764-1.624-6.224-5.412-6.412-5.66-.188-.252-1.532-2.04-1.532-3.892 0-1.852.968-2.764 1.312-3.14.344-.376.752-.472 1.004-.472.252 0 .504.004.724.012.232.012.544-.088.852.652.312.752 1.064 2.604 1.156 2.792.092.188.156.408.032.66-.124.252-.188.408-.376.628-.188.22-.396.492-.564.66-.188.188-.384.392-.164.768.22.376.98 1.616 2.104 2.62 1.448 1.292 2.668 1.692 3.044 1.88.376.188.596.156.816-.096.22-.252.94-1.096 1.192-1.472.252-.376.504-.312.848-.188.344.124 2.192 1.032 2.568 1.22.376.188.628.284.72.44.092.156.092.904-.22 1.784z" />
        </svg>
      </a>
    </div>
  );
}
