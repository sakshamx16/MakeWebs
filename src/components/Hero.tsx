import React from 'react';
import { MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { agencyInfo, getWhatsAppUrl } from '../config/agency';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Background subtle ambient glows (clean and contained) */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[950px] h-[420px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-12 w-72 h-72 bg-emerald-700/5 blur-[110px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-7">
          {/* Contextual category identifier (clean, unboxed text per Zero-Pill discipline) */}
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            <span>Websites Built For Local Businesses</span>
            <span aria-hidden="true">·</span>
            <span className="text-neutral-400 font-normal">
              Restaurants, Cafes, Salons, Events &amp; Shops
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
            Professional Websites for Local Businesses
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg lg:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            {agencyInfo.subheadline}
          </p>

          {/* Quick Proof Points */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-y-3 gap-x-6 sm:gap-x-8 text-xs sm:text-sm text-neutral-300">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Mobile-First &amp; Ultra Fast</span>
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Direct WhatsApp Ordering</span>
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Google Maps &amp; Timings</span>
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Live in 5–7 Days</span>
            </span>
          </div>

          {/* Call To Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl(agencyInfo.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-lg transition-all shadow-md hover:shadow-emerald-500/25 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{agencyInfo.consultationCtaText}</span>
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-medium text-neutral-200 bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700/80 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>See Our Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Reassurance text */}
          <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto">
            No pressure or commitment. We discuss your business needs and show you a tailored preview.
          </p>
        </div>
      </div>
    </section>
  );
};
