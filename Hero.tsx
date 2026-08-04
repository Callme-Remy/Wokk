import React from 'react';
import { Star, MapPin, Clock, Phone, Flame, UtensilsCrossed, Calendar, ChevronRight, ShieldCheck, Heart } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import wokHeroImg from '../assets/images/wok_sizzler_hero_1785840532457.jpg';

interface HeroProps {
  onOpenOrder: () => void;
  onOpenReservation: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenOrder,
  onOpenReservation,
  onNavigateToSection,
}) => {
  return (
    <section id="hero" className="py-8 sm:py-12 bg-[#050505] text-[#F5F5F5] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Main Bento-Style Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Main Hero Card */}
          <div className="lg:col-span-7 bg-[#111111] rounded-3xl p-6 sm:p-10 border border-white/5 flex flex-col justify-between relative overflow-hidden min-h-[380px]">
            {/* Top Rating Display */}
            <div className="flex justify-between items-start mb-8 z-10">
              <div className="flex items-center space-x-2 bg-[#F27D26]/10 border border-[#F27D26]/30 px-3 py-1 rounded-full">
                <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
                <span className="text-[10px] font-bold text-[#F27D26] uppercase tracking-widest">
                  Halal-Assured Wok Cuisine
                </span>
              </div>

              <div className="flex flex-col items-end">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 fill-[#F27D26] text-[#F27D26]" />
                  <span className="text-3xl sm:text-4xl font-light text-[#F27D26] font-mono">{RESTAURANT_INFO.rating}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest opacity-50">1,217 Google Reviews</span>
              </div>
            </div>

            {/* Giant Title */}
            <div className="space-y-4 z-10 my-auto">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.9] tracking-tighter uppercase">
                AUTHENTIC<br />
                WOK-FIRED<br />
                <span className="text-white/20">CUISINE.</span>
              </h1>
              <p className="text-sm sm:text-base text-white/60 max-w-lg leading-relaxed">
                Halal-assured perfection for 22 years. Experience the soul of Chinese culinary arts with generous family portions, sizzling platters, and outdoor garden dining in Parklands.
              </p>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-3 pt-6 z-10 border-t border-white/5">
              <button
                onClick={onOpenOrder}
                className="bg-[#F27D26] hover:bg-[#e06c19] text-black px-6 py-3 rounded-full text-xs font-bold uppercase tracking-tighter flex items-center space-x-2 transition-all active:scale-95 shadow-lg"
              >
                <UtensilsCrossed className="w-4 h-4 text-black" />
                <span>Order Online Now</span>
                <ChevronRight className="w-4 h-4 text-black" />
              </button>

              <button
                onClick={onOpenReservation}
                className="bg-[#1A1A1A] hover:bg-white/10 text-white border border-white/10 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all"
              >
                <Calendar className="w-4 h-4 text-[#F27D26]" />
                <span>Find a Table</span>
              </button>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            
            {/* Book Table Action Card (Signature Orange Bento Card) */}
            <div
              onClick={onOpenReservation}
              className="bg-[#F27D26] rounded-3xl p-8 flex flex-col justify-between text-black cursor-pointer hover:bg-[#e06c19] transition-all group shadow-xl"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase leading-none tracking-tighter">
                  Book a<br />Table
                </h3>
                <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center group-hover:scale-110 transition-transform font-bold text-xl">
                  →
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold opacity-90 pt-4">
                Available daily until 10:30 PM. Ideal for quiet garden dinners, family feasts, or business lunches.
              </p>
            </div>

            {/* Highlights Card */}
            <div className="bg-[#1A1A1A] rounded-3xl p-6 sm:p-8 border border-white/5 flex flex-col justify-between space-y-4">
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#F27D26] font-bold">
                Popular Menu Highlights
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm">
                <li className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-medium text-white">Sweet & Sour Chicken</span>
                  <span className="text-xs font-mono opacity-60">Ksh 1,450</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-medium text-white">Sizzling Black Pepper Beef</span>
                  <span className="text-xs font-mono opacity-60">Ksh 1,850</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="font-medium text-white">Fresh Tree Tomato Juice</span>
                  <span className="text-xs font-mono text-[#F27D26] font-bold">Ksh 450</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Secondary Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Location Card */}
          <div className="bg-[#111111] rounded-3xl p-6 border border-white/5 flex flex-col justify-between space-y-4">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] opacity-50 font-bold mb-2">Location</h4>
              <p className="text-sm font-medium leading-snug text-white">
                Kolobot Road, KenGen RBS Apartments<br />
                Parklands, Nairobi, Kenya
              </p>
            </div>
            <div className="text-xs opacity-60 font-mono flex items-center justify-between border-t border-white/10 pt-3">
              <span>0724 100100</span>
              <span className="text-[#F27D26] font-bold">Open Daily 11:00 AM</span>
            </div>
          </div>

          {/* Featured Amenities Card */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 border border-white/5 flex flex-col justify-between space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#F27D26] font-bold">Amenities</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] uppercase font-bold text-white/80">
              <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">Dine-in Garden</div>
              <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">Express Delivery</div>
              <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">100% Halal</div>
              <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">Bouncing Castle</div>
            </div>
            <p className="text-[11px] opacity-50 italic">"Large portions for the whole family"</p>
          </div>

          {/* Review Spotlight (White Contrast Card) */}
          <div className="bg-white text-black rounded-3xl p-6 flex flex-col justify-between space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <div className="flex space-x-1 text-[#F27D26]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#F27D26] text-[#F27D26]" />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded">
                Local Guide
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium leading-relaxed italic">
              "The experience was just the best... Their portions are big. Nice place to have a quiet dinner."
            </p>
            <div className="flex justify-between items-center pt-2 border-t border-black/10 text-[10px] font-bold uppercase tracking-wider">
              <span>Gillian Muiruri</span>
              <span className="opacity-50">5 ★ Google Review</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
