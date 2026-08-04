import React, { useState } from 'react';
import { Camera, Image as ImageIcon, X, Maximize2 } from 'lucide-react';
import wokHeroImg from '../assets/images/wok_sizzler_hero_1785840532457.jpg';
import feastImg from '../assets/images/mister_wok_feast_1785840555973.jpg';
import gardenImg from '../assets/images/garden_dining_vibe_1785840567960.jpg';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const galleryItems = [
    {
      id: 'g-1',
      title: 'Sizzling Wok Flame Sensation',
      category: 'food',
      image: wokHeroImg,
      subtitle: 'Cooked fresh to order on high wok heat'
    },
    {
      id: 'g-2',
      title: 'Mister Wok Family Chinese Banquet',
      category: 'food',
      image: feastImg,
      subtitle: 'Sweet & Sour Chicken, Fried Rice, Wings & Tree Tomato Juice'
    },
    {
      id: 'g-3',
      title: 'Outdoor Garden Night Atmosphere',
      category: 'vibe',
      image: gardenImg,
      subtitle: 'Tranquil garden seating with ambient lanterns at KenGen RBS Gardens'
    },
    {
      id: 'g-4',
      title: 'Signature Fresh Tree Tomato Juice',
      category: 'juice',
      image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
      subtitle: 'Freshly blended local tamarillo juice'
    },
    {
      id: 'g-5',
      title: 'Crispy Chicken Wings & Lollipops',
      category: 'food',
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
      subtitle: 'Popular starter mentioned 7+ times in reviews'
    },
    {
      id: 'g-6',
      title: 'Chicken Hakka Chow Mein Noodles',
      category: 'food',
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
      subtitle: 'Soft wheat noodles with wok vegetables'
    },
  ];

  const filteredItems = galleryItems.filter((i) => {
    if (selectedCategory === 'all') return true;
    return i.category === selectedCategory;
  });

  return (
    <section id="gallery" className="py-16 bg-[#050505] text-[#F5F5F5] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Photos & Visual Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter uppercase">
            PHOTOS & <span className="text-[#F27D26]">RESTAURANT VIBE</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Take a visual tour of our dishes, outdoor garden ambiance, and vibrant wok-fired dining environment in Parklands.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'food', label: 'Food & Sizzlers' },
            { id: 'vibe', label: 'Outdoor Garden Vibe' },
            { id: 'juice', label: 'Signature Juices' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#F27D26] text-black shadow-lg'
                  : 'bg-[#111111] text-white/70 hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item.image)}
              className="bg-[#111111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#F27D26]/40 transition-all duration-300 group cursor-pointer shadow-xl relative"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

                <div className="absolute top-3 right-3 p-2 bg-[#050505]/80 rounded-full text-[#F27D26] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#111111]/90 backdrop-blur-sm rounded-2xl border border-white/5">
                  <h3 className="font-bold text-white text-sm">{item.title}</h3>
                  <p className="text-[11px] text-[#F27D26]">{item.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white p-2 bg-[#111111] rounded-full border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxImage}
              alt="Expanded view"
              className="max-w-full max-h-[85vh] rounded-2xl border border-white/10 object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
