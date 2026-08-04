import React from 'react';
import { Flame, Phone, MapPin, Clock, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenReservation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-[#F5F5F5] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('hero')}>
              <div className="w-10 h-10 rounded-2xl bg-[#111111] p-0.5 shadow-lg border border-white/10 flex items-center justify-center">
                <Flame className="w-6 h-6 text-[#F27D26]" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tighter text-white uppercase">
                  Mister Wok Parklands
                </span>
                <p className="text-[10px] uppercase text-[#F27D26] tracking-widest font-bold">
                  Mister Wok Since 2004
                </p>
              </div>
            </div>

            <p className="text-xs text-white/60 leading-relaxed max-w-sm">
              22 years of authentic, wok-fired Chinese cuisine in Nairobi. Halal-assured meats, generous family portions, fast wok preparation, and tranquil outdoor garden dining with kids bouncing castle.
            </p>

            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3.5 py-1.5 rounded-full w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Halal Assured Kitchen</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-2 text-xs">
              {['menu', 'halal-about', 'reviews', 'location-hours', 'gallery'].map((sec) => (
                <li key={sec}>
                  <button
                    onClick={() => onNavigate(sec)}
                    className="text-white/60 hover:text-[#F27D26] transition-colors capitalize"
                  >
                    {sec.replace('-', ' & ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest">Contact & Location</h3>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.locatedIn}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="font-bold text-white hover:text-[#F27D26]">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#F27D26] shrink-0" />
                <span className="font-mono">11:00 AM – 10:30 PM Daily</span>
              </li>
            </ul>
          </div>

          {/* Action Col */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest">Reservations</h3>
            <p className="text-xs text-white/60">
              Planning a family meal or quiet garden dinner? Book a table online with instant confirmation.
            </p>
            <button
              onClick={onOpenReservation}
              className="w-full py-3 bg-[#F27D26] hover:bg-[#e06c19] text-black font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition-all"
            >
              Reserve a Table
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Mister Wok Parklands. All rights reserved.</p>
          
          <div className="flex items-center space-x-4">
            <span>KenGen RBS Gardens, Kolobot Rd, Parklands</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[#111111] border border-white/10 text-white/60 hover:text-white"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
