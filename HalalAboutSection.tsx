import React, { useState } from 'react';
import { ShieldCheck, Flame, Smile, Award, Utensils, ChevronDown, ChevronUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import gardenVibeImg from '../assets/images/garden_dining_vibe_1785840567960.jpg';

export const HalalAboutSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="halal-about" className="py-16 bg-[#050505] text-[#F5F5F5] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Grid: Story & Halal Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#111111]">
              <img
                src={gardenVibeImg}
                alt="Mister Wok Parklands Outdoor Garden"
                className="w-full h-[380px] lg:h-[460px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

              <div className="absolute top-4 left-4 bg-emerald-950/90 backdrop-blur-md px-3.5 py-2 rounded-full border border-emerald-500/40 flex items-center space-x-2 text-emerald-300 text-xs font-bold shadow-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Halal Assured</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-[#111111]/95 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-xl space-y-2">
                <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-wider">
                  <Smile className="w-4 h-4" />
                  <span>Kids Bouncing Castle & Family Garden</span>
                </div>
                <p className="text-xs text-white/60">
                  Relax in our tranquil Parklands garden venue while your children enjoy our outdoor bouncing castle safely.
                </p>
              </div>
            </div>
          </div>

          {/* Right Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-1.5 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
                <Award className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Established 2004 · 22 Years in Nairobi</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter uppercase">
                AUTHENTIC WOK CUISINE & <span className="text-[#F27D26]">HALAL COMMITMENT</span>
              </h2>
            </div>

            <p className="text-white/60 text-sm sm:text-base leading-relaxed">
              For 22 years, Mister Wok Parklands has been Nairobi's premier destination for wok-fired Chinese dishes. Every meal is cooked fresh to order over high-temperature flames, locking in maximum flavor, crispness, and aroma.
            </p>

            {/* Halal Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#111111] p-5 rounded-3xl border border-white/5 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span>100% Halal Certified Meats</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  All chicken, beef, and lamb ingredients are sourced strictly from accredited Halal slaughterhouses.
                </p>
              </div>

              <div className="bg-[#111111] p-5 rounded-3xl border border-white/5 space-y-2">
                <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-sm">
                  <Flame className="w-5 h-5 shrink-0" />
                  <span>Zero Pork & Zero Alcohol</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Our kitchen maintains strict hygiene standards with zero pork products or cooking wines used in any preparation.
                </p>
              </div>

              <div className="bg-[#111111] p-5 rounded-3xl border border-white/5 space-y-2">
                <div className="flex items-center space-x-2 text-red-400 font-bold text-sm">
                  <Utensils className="w-5 h-5 shrink-0" />
                  <span>Generous Family Portions</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Our dishes are designed for sharing, offering big portions suitable for whole family meals and takeaways.
                </p>
              </div>

              <div className="bg-[#111111] p-5 rounded-3xl border border-white/5 space-y-2">
                <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-sm">
                  <Smile className="w-5 h-5 shrink-0" />
                  <span>Kids Bouncing Castle</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Family-friendly environment with safe outdoor bouncy castle play area for children.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* FAQs Section */}
        <div className="bg-[#111111] rounded-3xl p-6 sm:p-10 border border-white/5 shadow-2xl space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tighter">
              FREQUENTLY ASKED <span className="text-[#F27D26]">QUESTIONS</span>
            </h3>
            <p className="text-xs text-white/50 uppercase tracking-widest">
              Everything you need to know about dining at Mister Wok Parklands
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {RESTAURANT_INFO.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#1A1A1A] rounded-2xl border border-white/5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full text-left p-4 text-xs sm:text-sm font-bold text-white flex justify-between items-center hover:text-[#F27D26] transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaqIndex === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#F27D26] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                </button>

                {openFaqIndex === idx && (
                  <div className="p-4 pt-0 text-xs text-white/60 border-t border-white/5 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
