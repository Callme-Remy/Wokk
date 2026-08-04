import React, { useState } from 'react';
import { ShoppingBag, Calendar, Phone, MapPin, Clock, ShieldCheck, Menu, X, Flame } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  onOpenCart,
  onOpenReservation,
  activeSection,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'menu', label: 'Menu' },
    { id: 'halal-about', label: 'About & Halal' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'location-hours', label: 'Contact & Hours' },
    { id: 'gallery', label: 'Gallery' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-white/10 text-[#F5F5F5] shadow-2xl">
      {/* Top Banner - Phone & Live Hours */}
      <div className="bg-[#111111] border-b border-white/5 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center bg-[#F27D26]/10 text-[#F27D26] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-[#F27D26]/30">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              100% Halal Assured
            </span>
            <span className="hidden sm:inline-flex items-center text-white/60">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
              {RESTAURANT_INFO.statusText}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-white/70">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="flex items-center hover:text-[#F27D26] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
              <span>Call: {RESTAURANT_INFO.phone}</span>
            </a>
            <span className="hidden md:inline-flex items-center text-white/50">
              <MapPin className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
              KenGen RBS Gardens, Parklands
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div
            onClick={() => handleNavClick('hero')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#F27D26] p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-200 flex items-center justify-center text-black">
              <Flame className="w-6 h-6 text-black fill-black" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-2xl tracking-tighter text-[#F27D26] leading-none">
                MISTER WOK
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 text-white mt-1">
                Parklands Nairobi • Since 2004
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm uppercase tracking-widest opacity-90">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors py-1 ${
                  activeSection === link.id
                    ? 'text-[#F27D26] font-bold border-b-2 border-[#F27D26]'
                    : 'text-white/80 hover:text-[#F27D26]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full bg-[#1A1A1A] text-white border border-white/10 hover:border-[#F27D26] hover:text-[#F27D26] transition-all"
            >
              <Calendar className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Book Table</span>
            </button>

            <button
              onClick={onOpenCart}
              className="bg-[#F27D26] hover:bg-[#e06c19] text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-tighter transition-all flex items-center space-x-2 shadow-lg active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-black" />
              <span>Order Online</span>
              {cartItemCount > 0 && (
                <span className="bg-black text-[#F27D26] px-2 py-0.5 text-[10px] rounded-full font-bold ml-1">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#111111] border border-white/10 text-white/80 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#050505] border-b border-white/10 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-4 py-3 rounded-2xl text-xs uppercase tracking-widest font-bold ${
                  activeSection === link.id
                    ? 'bg-[#F27D26] text-black'
                    : 'text-white/80 hover:bg-[#111111] hover:text-[#F27D26]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col space-y-2">
            <button
              onClick={() => {
                onOpenReservation();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-[#111111] text-[#F27D26] border border-[#F27D26]/40 font-bold text-xs uppercase tracking-wider"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table (Reservation)</span>
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 font-bold text-xs uppercase tracking-wider"
            >
              <Phone className="w-4 h-4" />
              <span>Call 0724 100100</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
