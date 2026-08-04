import React, { useState, useMemo } from 'react';
import { Search, Flame, ShieldCheck, Plus, Check, Filter, Info, Sparkles, X, ChevronRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem, CartItem } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, spiciness: 'mild' | 'medium' | 'hot' | 'extra_hot', notes: string) => void;
  onOpenCart: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart, onOpenCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSpicinessFilter, setSelectedSpicinessFilter] = useState<string>('all');
  const [activeItemForCustomization, setActiveItemForCustomization] = useState<MenuItem | null>(null);
  
  // Customization modal state
  const [chosenSpiciness, setChosenSpiciness] = useState<'mild' | 'medium' | 'hot' | 'extra_hot'>('medium');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [addedSuccessItem, setAddedSuccessItem] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'popular', label: '🔥 Popular Highlights' },
    { id: 'sizzlers', label: '🥘 Sizzlers' },
    { id: 'chicken', label: '🍗 Chicken Specialties' },
    { id: 'beef_lamb', label: '🥩 Beef & Lamb' },
    { id: 'seafood', label: '🦐 Seafood' },
    { id: 'rice_noodles', label: '🍜 Rice & Noodles' },
    { id: 'vegetarian', label: '🥦 Vegetarian' },
    { id: 'soups_starters', label: '🥟 Soups & Starters' },
    { id: 'drinks', label: '🍹 Tree Tomato & Juices' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'all'
          ? true
          : selectedCategory === 'popular'
          ? item.isPopular
          : item.category === selectedCategory;

      // Search match
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      // Spiciness match
      const matchesSpiciness =
        selectedSpicinessFilter === 'all'
          ? true
          : selectedSpicinessFilter === 'none'
          ? !item.spiciness || item.spiciness === 'none'
          : item.spiciness === selectedSpicinessFilter;

      return matchesCategory && matchesSearch && matchesSpiciness;
    });
  }, [selectedCategory, searchQuery, selectedSpicinessFilter]);

  const handleOpenCustomize = (item: MenuItem) => {
    setActiveItemForCustomization(item);
    setChosenSpiciness(item.spiciness === 'spicy' ? 'hot' : item.spiciness === 'medium' ? 'medium' : 'mild');
    setCustomNotes('');
  };

  const handleConfirmAddToCart = () => {
    if (!activeItemForCustomization) return;
    onAddToCart(activeItemForCustomization, chosenSpiciness, customNotes);
    setAddedSuccessItem(activeItemForCustomization.id);
    setActiveItemForCustomization(null);

    setTimeout(() => {
      setAddedSuccessItem(null);
    }, 2000);
  };

  return (
    <section id="menu" className="py-16 bg-[#050505] text-[#F5F5F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Freshly Cooked to Order</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter uppercase">
            MISTER WOK <span className="text-[#F27D26]">SPECIALTIES</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Authentic, wok-fired Chinese dishes prepared with 100% Halal-assured meats, generous family portions, and rich authentic szechuan & canton flavors.
          </p>
        </div>

        {/* Search & Spiciness Filters Bar */}
        <div className="bg-[#111111] p-5 rounded-3xl border border-white/5 mb-8 space-y-4 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-7 relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes (e.g. Sweet and Sour Chicken, Sizzlers, Tree Tomato Juice...)"
                className="w-full bg-[#1A1A1A] border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#F27D26] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Spiciness Filter Dropdown */}
            <div className="md:col-span-5 flex items-center space-x-2">
              <Filter className="w-4 h-4 text-[#F27D26] shrink-0" />
              <span className="text-xs text-white/60 font-semibold uppercase tracking-wider shrink-0">Spice:</span>
              <div className="flex flex-wrap gap-1.5 w-full">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'none', label: 'Mild/None' },
                  { id: 'medium', label: 'Medium 🌶️' },
                  { id: 'spicy', label: 'Spicy 🌶️🌶️' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSpicinessFilter(s.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      selectedSpicinessFilter === s.id
                        ? 'bg-[#F27D26] text-black font-extrabold'
                        : 'bg-[#1A1A1A] text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Categories Tab Pill Selector */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-white/5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#F27D26] text-black shadow-lg scale-105'
                    : 'bg-[#1A1A1A] text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-3">
            <Info className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">No dishes found matching your filter</h3>
            <p className="text-slate-400 text-sm">Try clearing your search query or selecting another category.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedSpicinessFilter('all');
              }}
              className="px-4 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-amber-400"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#111111] rounded-3xl border border-white/5 hover:border-[#F27D26]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl"
              >
                <div>
                  {/* Image Header with Badges */}
                  <div className="relative h-48 overflow-hidden bg-[#1A1A1A]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.isPopular && (
                        <span className="bg-[#F27D26] text-black font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                          Popular
                        </span>
                      )}
                      {item.isHalal && (
                        <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 font-bold text-[10px] px-2 py-0.5 rounded-full">
                          Halal
                        </span>
                      )}
                    </div>

                    {/* Price Tag Badge */}
                    <div className="absolute bottom-3 right-3 bg-black/80 border border-white/10 px-3 py-1 rounded-full shadow-lg">
                      <span className="text-[#F27D26] font-mono font-extrabold text-sm">
                        Ksh {item.price.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-base text-white group-hover:text-[#F27D26] transition-colors tracking-tight">
                        {item.name}
                      </h3>
                      {item.spiciness && item.spiciness !== 'none' && (
                        <span className="text-[10px] uppercase font-bold text-[#F27D26] bg-[#F27D26]/10 px-2 py-0.5 rounded-full border border-[#F27D26]/20 shrink-0">
                          {item.spiciness === 'spicy' ? '🌶️🌶️ Hot' : '🌶️ Mild'}
                        </span>
                      )}
                    </div>

                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {/* Portion Size & Tag Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {item.portionSize && (
                        <span className="text-[10px] font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                          {item.portionSize}
                        </span>
                      )}
                      {item.tags?.map((tag) => (
                        <span key={tag} className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/5 uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleOpenCustomize(item)}
                    className={`w-full flex items-center justify-center space-x-2 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      addedSuccessItem === item.id
                        ? 'bg-emerald-500 text-black'
                        : 'bg-[#F27D26] hover:bg-[#e06c19] text-black shadow-lg active:scale-95'
                    }`}
                  >
                    {addedSuccessItem === item.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Order!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add to Order</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Item Customization Modal */}
      {activeItemForCustomization && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-white/10 rounded-3xl max-w-lg w-full p-6 text-white space-y-5 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <button
              onClick={() => setActiveItemForCustomization(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-1 rounded-full bg-[#111111] border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-4">
              <img
                src={activeItemForCustomization.image}
                alt={activeItemForCustomization.name}
                className="w-20 h-20 rounded-2xl object-cover border border-white/10 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[10px] font-bold text-[#F27D26] uppercase tracking-widest">
                  Mister Wok Kitchen
                </span>
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  {activeItemForCustomization.name}
                </h3>
                <p className="text-[#F27D26] font-mono font-extrabold text-base">
                  Ksh {activeItemForCustomization.price.toLocaleString()}
                </p>
              </div>
            </div>

            <p className="text-xs text-white/60 bg-[#111111] p-3 rounded-2xl border border-white/5">
              {activeItemForCustomization.description}
            </p>

            {/* Spiciness Level Selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#F27D26] uppercase tracking-widest block">
                Select Spice Level (Wok Heat)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'mild', label: 'Mild / No Chilli' },
                  { id: 'medium', label: 'Medium 🌶️' },
                  { id: 'hot', label: 'Hot 🌶️🌶️' },
                  { id: 'extra_hot', label: 'Extra Hot 🌶️🌶️🌶️' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setChosenSpiciness(s.id as any)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                      chosenSpiciness === s.id
                        ? 'bg-[#F27D26] text-black border-[#F27D26]'
                        : 'bg-[#111111] text-white/70 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white/60 block">
                Special Kitchen Instructions (Optional)
              </label>
              <input
                type="text"
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="e.g. Extra sauce, less salt, no onions..."
                className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
              />
            </div>

            {/* Confirm CTA */}
            <div className="pt-2 flex space-x-3">
              <button
                onClick={() => setActiveItemForCustomization(null)}
                className="flex-1 py-3 bg-[#111111] hover:bg-white/10 text-white/70 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAddToCart}
                className="flex-[2] py-3 bg-[#F27D26] hover:bg-[#e06c19] text-black rounded-full text-xs font-extrabold uppercase tracking-tighter shadow-lg flex items-center justify-center space-x-1.5"
              >
                <span>Add to Order (Ksh {activeItemForCustomization.price.toLocaleString()})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
