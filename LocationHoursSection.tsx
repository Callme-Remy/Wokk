import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Send, Car, CheckCircle2, ChevronRight, Copy, Check } from 'lucide-react';
import { RESTAURANT_INFO, OPERATING_HOURS } from '../data/restaurantInfo';

export const LocationHoursSection: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<string>('westlands');
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);
  const [sentToPhoneStatus, setSentToPhoneStatus] = useState(false);
  const [phoneForSMS, setPhoneForSMS] = useState('');

  const routes = [
    {
      id: 'westlands',
      title: 'From Westlands (Sarit / Westgate)',
      distance: '2.5 km',
      driveTime: '6 - 8 mins',
      directions: 'Head east via Parklands Road or Ring Road Parklands onto Kolobot Road. Enter KenGen RBS Gardens entrance.',
    },
    {
      id: 'cbd',
      title: 'From Nairobi CBD (Globe Roundabout)',
      distance: '3.1 km',
      driveTime: '8 - 12 mins',
      directions: 'Take Murang’a Road northbound, turn left onto Forest Road, then right onto Kolobot Road to KenGen RBS Apartments.',
    },
    {
      id: 'muthaiga',
      title: 'From Muthaiga / Gigiri / UN',
      distance: '4.8 km',
      driveTime: '10 - 14 mins',
      directions: 'Drive south via Limuru Road, turn right at Parklands onto Kolobot Road. Destination is on your left in KenGen RBS Gardens.',
    },
    {
      id: 'kilimani',
      title: 'From Kilimani / Lavington',
      distance: '6.2 km',
      driveTime: '15 - 20 mins',
      directions: 'Take Ring Road Kilimani to Westlands Bypass, proceed onto Kolobot Road Parklands.',
    },
  ];

  const handleCopyPlusCode = () => {
    navigator.clipboard.writeText(RESTAURANT_INFO.plusCode);
    setCopiedPlusCode(true);
    setTimeout(() => setCopiedPlusCode(false), 2000);
  };

  const handleSendToPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneForSMS) return;
    setSentToPhoneStatus(true);
    setTimeout(() => {
      setSentToPhoneStatus(false);
      setPhoneForSMS('');
    }, 3000);
  };

  return (
    <section id="location-hours" className="py-16 bg-[#050505] text-[#F5F5F5] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Visit Us in Parklands, Nairobi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter uppercase">
            LOCATION, HOURS & <span className="text-[#F27D26]">DIRECTIONS</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Conveniently situated inside KenGen RBS Gardens (Furnished & Serviced Apartments) on Kolobot Road, with ample secure parking and tranquil outdoor garden seating.
          </p>
        </div>

        {/* Top Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Map & Route Planner */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Visual Simulated Map Display */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#111111] shadow-2xl h-80 sm:h-96 flex flex-col justify-between p-6">
              {/* Background map grid decoration */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: `radial-gradient(#F27D26 1px, transparent 1px), radial-gradient(#F27D26 1px, #050505 1px)`,
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 10px 10px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

              {/* Map Pins Header */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-[#111111]/90 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-xl space-y-1">
                  <span className="text-[10px] font-bold text-[#F27D26] uppercase tracking-widest block font-mono">
                    Plus Code: {RESTAURANT_INFO.plusCode}
                  </span>
                  <h3 className="font-extrabold text-base text-white tracking-tight">
                    Mister Wok Parklands
                  </h3>
                  <p className="text-xs text-white/60">
                    {RESTAURANT_INFO.locatedIn}
                  </p>
                </div>

                <button
                  onClick={handleCopyPlusCode}
                  className="bg-[#111111]/90 hover:bg-white/10 text-[#F27D26] text-xs px-3.5 py-2 rounded-full border border-white/10 flex items-center space-x-1.5 shadow font-bold uppercase tracking-wider"
                >
                  {copiedPlusCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPlusCode ? 'Copied!' : 'Copy Plus Code'}</span>
                </button>
              </div>

              {/* Center Map Pin Graphic */}
              <div className="relative z-10 my-auto text-center space-y-2">
                <div className="inline-flex p-4 rounded-full bg-[#F27D26] text-black shadow-2xl animate-bounce border-2 border-white">
                  <MapPin className="w-8 h-8" />
                </div>
                <div className="text-xs font-bold text-white bg-[#050505]/90 px-4 py-1.5 rounded-full border border-white/10 inline-block shadow uppercase tracking-wider">
                  Kolobot Road, KenGen RBS Gardens
                </div>
              </div>

              {/* Bottom CTAs on Map */}
              <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('Mister Wok Parklands KenGen RBS Gardens Nairobi')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-full bg-[#F27D26] text-black font-extrabold text-xs uppercase tracking-wider shadow hover:bg-[#e06c19]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="inline-flex items-center justify-center space-x-1.5 py-3 px-5 rounded-full bg-[#111111] text-emerald-400 border border-emerald-500/40 font-bold text-xs hover:bg-white/10"
                >
                  <Phone className="w-4 h-4" />
                  <span>0724 100100</span>
                </a>
              </div>
            </div>

            {/* Route Driving Helper Selector */}
            <div className="bg-[#111111] rounded-3xl p-5 border border-white/5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="text-base font-extrabold text-white flex items-center space-x-2 tracking-tight">
                  <Car className="w-4 h-4 text-[#F27D26]" />
                  <span>Driving Routes from Nairobi Hubs</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {routes.map((rt) => (
                  <button
                    key={rt.id}
                    onClick={() => setSelectedRoute(rt.id)}
                    className={`p-2.5 rounded-2xl text-xs font-bold transition-all text-left border ${
                      selectedRoute === rt.id
                        ? 'bg-[#F27D26] text-black border-[#F27D26]'
                        : 'bg-[#1A1A1A] text-white/70 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="block truncate">{rt.title.split(' ')[1]}</span>
                    <span className="text-[10px] opacity-80 block font-mono">{rt.driveTime}</span>
                  </button>
                ))}
              </div>

              {/* Selected Route Info Box */}
              {(() => {
                const activeRt = routes.find((r) => r.id === selectedRoute) || routes[0];
                return (
                  <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 text-xs space-y-2">
                    <div className="flex justify-between items-center text-[#F27D26] font-bold">
                      <span>{activeRt.title}</span>
                      <span className="bg-[#F27D26]/20 text-[#F27D26] px-2 py-0.5 rounded-full text-[10px] font-mono">
                        {activeRt.distance} · {activeRt.driveTime}
                      </span>
                    </div>
                    <p className="text-white/60 leading-relaxed">{activeRt.directions}</p>
                  </div>
                );
              })()}

              {/* Send to Phone SMS Widget */}
              <form onSubmit={handleSendToPhone} className="bg-[#1A1A1A] p-3 rounded-2xl border border-white/5 space-y-2">
                <span className="text-xs font-bold text-white/70 block">📱 Send Location SMS to Phone</span>
                <div className="flex space-x-2">
                  <input
                    type="tel"
                    value={phoneForSMS}
                    onChange={(e) => setPhoneForSMS(e.target.value)}
                    placeholder="Enter phone number (e.g. 0724 100 100)"
                    className="flex-1 bg-[#111111] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#F27D26] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-[#e06c19] flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
                {sentToPhoneStatus && (
                  <p className="text-[11px] text-emerald-400 font-bold">
                    ✓ Directions sent to {phoneForSMS}!
                  </p>
                )}
              </form>

            </div>

          </div>

          {/* Right Column: Operating Hours & Popular Times */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Opening Hours Schedule */}
            <div className="bg-[#111111] rounded-3xl p-6 border border-white/5 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-[#F27D26]" />
                  <h3 className="text-lg font-extrabold text-white tracking-tight">Opening Hours</h3>
                </div>
                <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-bold">
                  Closes 10:30 PM
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {OPERATING_HOURS.map((oh) => (
                  <div
                    key={oh.day}
                    className={`flex justify-between items-center py-2 px-3 rounded-xl ${
                      oh.isToday
                        ? 'bg-[#F27D26]/20 border border-[#F27D26]/40 text-[#F27D26] font-bold'
                        : 'text-white/60 hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <span>{oh.day}</span>
                      {oh.isToday && (
                        <span className="text-[10px] bg-[#F27D26] text-black px-1.5 py-0.2 rounded font-extrabold uppercase">
                          Today
                        </span>
                      )}
                    </span>
                    <span className="font-mono">{oh.open} – {oh.close}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Times Graph (Tuesdays / Peak Hours) */}
            <div className="bg-[#111111] rounded-3xl p-6 border border-white/5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-white tracking-tight">Popular Times (Tuesdays / Daily)</h3>
                  <p className="text-[11px] text-[#F27D26] font-semibold">Live: Not too busy right now</p>
                </div>
              </div>

              {/* Bar Graph */}
              <div className="h-28 flex items-end justify-between space-x-1.5 pt-4">
                {RESTAURANT_INFO.popularTimes.map((pt) => (
                  <div key={pt.time} className="flex-1 flex flex-col items-center space-y-1 group">
                    <div className="w-full bg-[#1A1A1A] rounded-t-sm h-20 flex items-end overflow-hidden relative">
                      <div
                        className={`w-full rounded-t-sm transition-all duration-500 ${
                          pt.isPeak
                            ? 'bg-[#F27D26]'
                            : 'bg-[#F27D26]/30 group-hover:bg-[#F27D26]'
                        }`}
                        style={{ height: `${pt.busyLevel}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-white/40 font-mono">{pt.time}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-white/50 text-center">
                Peak dining hours: <strong className="text-[#F27D26]">1:00 PM (Lunch)</strong> & <strong className="text-[#F27D26]">7:00 PM – 8:30 PM (Dinner)</strong>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
