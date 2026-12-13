import React from 'react';
import {
  MessageCircle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/agency';

export const DirectOrderingSection: React.FC = () => {
  return (
    <section id="direct-ordering" className="py-24 bg-neutral-900/60 border-y border-neutral-800 relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            Direct Customer Channel
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
            Give Your Customers a Direct Way to Reach You
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto">
            Third-party platforms can be useful for discovery, while your own website gives you
            an additional direct channel for customers—with zero per-order commission fees and a direct relationship.
          </p>
        </div>

        {/* 5-Step Visual Flow */}
        <div className="mt-16">
          <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider text-center mb-6">
            How The Direct Customer Flow Works:
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
            
            {/* Step 1 */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between text-left">
              <div>
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs mb-3">
                  01
                </div>
                <div className="text-sm font-bold text-white">Discovery</div>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  Customer finds you via Google Search, Instagram bio, or scans your table QR code.
                </p>
              </div>
              <div className="mt-4 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span>Google / IG / QR Code</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between text-left">
              <div>
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs mb-3">
                  02
                </div>
                <div className="text-sm font-bold text-white">Your Website</div>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  Your website loads instantly on their phone. No app download or sign-up needed.
                </p>
              </div>
              <div className="mt-4 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span>Fast Mobile Web</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between text-left">
              <div>
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs mb-3">
                  03
                </div>
                <div className="text-sm font-bold text-white">Digital Menu</div>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  Customer browses your categorized dishes, photos, prices, and options.
                </p>
              </div>
              <div className="mt-4 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span>Visual Food Catalog</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between text-left">
              <div>
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs mb-3">
                  04
                </div>
                <div className="text-sm font-bold text-white">WhatsApp Order</div>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  Customer taps &quot;Order on WhatsApp&quot;. An organized list of items is formatted automatically.
                </p>
              </div>
              <div className="mt-4 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span>1-Tap Transfer</span>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-neutral-950 border border-emerald-500/30 bg-emerald-950/10 rounded-xl p-5 flex flex-col justify-between text-left">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-xs mb-3">
                  05
                </div>
                <div className="text-sm font-bold text-white">Direct Order In</div>
                <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                  Your kitchen receives the order on WhatsApp. You confirm and prepare it directly.
                </p>
              </div>
              <div className="mt-4 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span>Direct Customer Relationship</span>
              </div>
            </div>

          </div>
        </div>

        {/* Direct Ordering Benefits Card (Simulator Removed) */}
        <div className="mt-12 bg-neutral-950 rounded-2xl border border-neutral-800 p-6 sm:p-8 text-left">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-neutral-800/80">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Ordering</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Receive Organized Orders Straight on Your WhatsApp
              </h3>
            </div>

            <a
              href={getWhatsAppUrl("Hi! I would like to build a direct WhatsApp ordering website for my restaurant/store.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Build My Business Website</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
              <div className="text-xs text-neutral-300 leading-relaxed">
                <strong className="text-white font-semibold block mb-1">Keep 100% of your earnings</strong>
                Avoid paying 20% to 30% aggregator commission on orders from your regular customers.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
              <div className="text-xs text-neutral-300 leading-relaxed">
                <strong className="text-white font-semibold block mb-1">Own your customer contact list</strong>
                Build a database of loyal neighborhood regulars who order directly from you.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
              <div className="text-xs text-neutral-300 leading-relaxed">
                <strong className="text-white font-semibold block mb-1">Both channels can coexist</strong>
                You do not have to leave any existing platforms; you simply add a direct channel.
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
