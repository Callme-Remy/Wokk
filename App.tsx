import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { CartDrawer } from './components/CartDrawer';
import { ReservationModal } from './components/ReservationModal';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { HalalAboutSection } from './components/HalalAboutSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';
import { MenuItem, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const handleAddToCart = (
    menuItem: MenuItem,
    spicinessChoice: 'mild' | 'medium' | 'hot' | 'extra_hot',
    notes: string
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.menuItem.id === menuItem.id && i.spicinessChoice === spicinessChoice
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        if (notes) updated[existingIndex].specialInstructions = notes;
        return updated;
      } else {
        return [
          ...prev,
          {
            menuItem,
            quantity: 1,
            spicinessChoice,
            specialInstructions: notes,
          },
        ];
      }
    });
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-sans selection:bg-[#F27D26] selection:text-black">
      
      {/* Sticky Header Navigation */}
      <Navbar
        cartItemCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        {/* Hero Banner & Highlights */}
        <Hero
          onOpenOrder={() => {
            handleNavigate('menu');
            setIsCartOpen(true);
          }}
          onOpenReservation={() => setIsReservationOpen(true)}
          onNavigateToSection={handleNavigate}
        />

        {/* Full Menu & Online Ordering Section */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Halal Guarantee & Restaurant Story */}
        <HalalAboutSection />

        {/* Google Reviews & Guest Ratings */}
        <ReviewsSection />

        {/* Photo Gallery */}
        <GallerySection />

        {/* Location, Driving Directions & Operating Hours */}
        <LocationHoursSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Table Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

    </div>
  );
}
