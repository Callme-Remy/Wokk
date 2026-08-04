import React, { useState } from 'react';
import { X, Calendar, Clock, Users, MapPin, CheckCircle2, Sparkles, Heart, Phone } from 'lucide-react';
import { ReservationDetails } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [confirmedBooking, setConfirmedBooking] = useState<{
    refCode: string;
    details: ReservationDetails;
  } | null>(null);

  const [form, setForm] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 4,
    seatingPreference: 'outdoor_garden',
    specialOccasion: 'Family Treat',
    specialRequests: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'MW-RES-' + Math.floor(1000 + Math.random() * 9000);
    setConfirmedBooking({
      refCode: ref,
      details: { ...form },
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#050505] border border-white/10 rounded-3xl max-w-xl w-full p-6 text-[#F5F5F5] space-y-6 relative shadow-2xl animate-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setConfirmedBooking(null);
            onClose();
          }}
          className="absolute top-4 right-4 text-white/50 hover:text-white p-1.5 rounded-full bg-[#111111] border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedBooking ? (
          /* Form Mode */
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="text-center space-y-1">
              <div className="inline-flex items-center space-x-1 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
                <span>Reserve at KenGen RBS Gardens</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white uppercase tracking-tight">FIND A TABLE</h2>
              <p className="text-xs text-white/60">
                Book outdoor garden seating or indoor dining at Mister Wok Parklands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Date */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              {/* Time */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Preferred Time</label>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                >
                  <option value="12:00">12:00 PM (Lunch)</option>
                  <option value="13:00">1:00 PM (Peak Lunch)</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM (Popular Dinner)</option>
                  <option value="20:00">8:00 PM (Peak Dinner)</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>

              {/* Guests */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Number of Guests</label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) })}
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                >
                  <option value={1}>1 Guest (Solo Dining)</option>
                  <option value={2}>2 Guests (Couple / Quiet Dinner)</option>
                  <option value={4}>4 Guests (Family Table)</option>
                  <option value={6}>6 Guests (Group)</option>
                  <option value={8}>8 Guests (Large Family)</option>
                  <option value={12}>12+ Guests (Party / Event)</option>
                </select>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Seating Area</label>
                <select
                  value={form.seatingPreference}
                  onChange={(e) => setForm({ ...form, seatingPreference: e.target.value as any })}
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                >
                  <option value="outdoor_garden">🌙 Outdoor Garden (Lanterns & Fresh Air)</option>
                  <option value="family_bouncing_castle">🏰 Family Area (Near Kids Bouncing Castle)</option>
                  <option value="indoor_dining">🏛️ Indoor Main Dining Room</option>
                  <option value="sizzler_vip">🥘 Sizzler VIP Platter Table</option>
                </select>
              </div>

              {/* Customer Name */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Emmah Ndiritu"
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="07XX XXX XXX"
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

            </div>

            {/* Special Request Notes */}
            <div>
              <label className="text-xs font-semibold text-white/60 block mb-1">
                Special Requests / Occasion (Optional)
              </label>
              <input
                type="text"
                value={form.specialRequests}
                onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                placeholder="e.g. Need high chair for toddler, birthday setup, quiet spot..."
                className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
              />
            </div>

            {/* Halal & Guarantee Note */}
            <div className="bg-[#111111] border border-white/10 p-3.5 rounded-2xl text-[11px] text-[#F27D26] flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#F27D26] shrink-0" />
              <span>Free instant reservation. No deposit required. 100% Halal environment.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#F27D26] hover:bg-[#e06c19] text-black font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition-all"
            >
              Confirm Table Booking
            </button>
          </form>
        ) : (
          /* Confirmation Ticket View */
          <div className="text-center space-y-5 py-2">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-[#F27D26] font-extrabold uppercase tracking-widest font-mono">
                Booking Reference: {confirmedBooking.refCode}
              </span>
              <h2 className="text-2xl font-extrabold text-white uppercase tracking-tight">Table Reserved!</h2>
              <p className="text-xs text-white/60">
                We look forward to hosting you at Mister Wok Parklands.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-[#111111] border border-white/10 p-4 rounded-2xl text-left space-y-2 text-xs">
              <div className="flex justify-between items-center text-[#F27D26] font-bold border-b border-white/5 pb-2">
                <span>Guest Name: {confirmedBooking.details.name}</span>
                <span>{confirmedBooking.details.guests} Guests</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-white/70 pt-1">
                <div>
                  <span className="text-white/40 block text-[10px] font-bold uppercase tracking-wider">DATE & TIME</span>
                  <strong className="text-white">
                    {confirmedBooking.details.date} at {confirmedBooking.details.time}
                  </strong>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] font-bold uppercase tracking-wider">SEATING AREA</span>
                  <strong className="text-[#F27D26] uppercase">
                    {confirmedBooking.details.seatingPreference.replace('_', ' ')}
                  </strong>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 text-[11px] text-white/50">
                📍 Location: KenGen RBS Gardens, Kolobot Road, Parklands, Nairobi
              </div>
            </div>

            <div className="text-xs text-white/50">
              Need to modify or cancel? Call us directly at{' '}
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-[#F27D26] font-bold underline">
                0724 100100
              </a>
            </div>

            <button
              onClick={() => {
                setConfirmedBooking(null);
                onClose();
              }}
              className="w-full py-3.5 bg-[#F27D26] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-[#e06c19]"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
