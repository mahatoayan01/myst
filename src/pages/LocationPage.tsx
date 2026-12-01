import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b myst-hairline pb-8">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
          Visit Myst Kompally
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
          Location, Landmarks &amp; Hours
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#596055]">
          Located in Satyam Enclave, Kompally — a standalone Bali-inspired building right
          behind Pullareddy Sweets and beside Hyndava Nimantran Function Hall.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left: Details & Hours */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border myst-hairline bg-[#FAF7F0] p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#3E4F39]" />
              <div>
                <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
                  Salon Address
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#1B1E19]">
                  {SALON_INFO.address}
                </p>
                <p className="mt-2 text-xs text-[#596055]">
                  Landmark: {SALON_INFO.landmarkNote}
                </p>
                <p className="mt-1 text-xs text-[#596055]">
                  Plus Code: {SALON_INFO.plusCode}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t myst-hairline pt-5">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#3E4F39] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#2F3E2B]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 border border-[#1B1E19] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-[#1B1E19] uppercase transition-colors hover:bg-[#1B1E19] hover:text-[#F5F1E8]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* 7-Day Opening Hours */}
          <div className="border myst-hairline bg-[#FAF7F0] p-6">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-[#3E4F39]" />
              <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
                Opening Hours
              </h2>
            </div>
            <div className="mt-4 divide-y myst-hairline">
              {OPENING_HOURS.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="font-medium text-[#1B1E19]">{item.day}</span>
                  <span className="text-[#596055]">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Google Maps Rating Snapshot */}
          <div className="border myst-hairline bg-[#191C17] p-6 text-[#F5F1E8]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#C59B5F] uppercase">
                  Google Maps Rating
                </p>
                <p className="mt-1 font-display text-4xl font-medium">
                  {SALON_INFO.rating} ★
                </p>
                <p className="text-xs text-[#D8D3C8]">
                  Based on {SALON_INFO.reviewCount} reviews
                </p>
              </div>
              <Star className="h-8 w-8 fill-[#C59B5F] text-[#C59B5F]" />
            </div>
            <div className="mt-5 space-y-2">
              {SALON_INFO.ratingBreakdown.map((row) => {
                const pct = Math.round((row.count / SALON_INFO.reviewCount) * 100);
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-8 text-[#D8D3C8]">{row.stars} ★</span>
                    <div className="h-1.5 flex-1 bg-[#2E342B]">
                      <div
                        className="h-full bg-[#C59B5F]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-[#D8D3C8]">{row.count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Map & Dusk Facade Photo */}
        <div className="space-y-6 lg:col-span-7">
          <div className="overflow-hidden border myst-hairline bg-[#EAE4D7]">
            <iframe
              title="Myst Salon Kompally Location Map"
              src={SALON_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 sm:h-[440px]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="overflow-hidden border myst-hairline bg-[#FAF7F0]">
              <img
                src="/images/myst-exterior-dusk-15.jpg"
                alt="Myst Salon Spa Nail Bar exterior entrance signage"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="p-4 text-xs text-[#596055]">
                Look for the backlit MYST entrance beside lush greenery in Satyam Enclave.
              </p>
            </div>
            <div className="flex flex-col justify-between border myst-hairline bg-[#EAE4D7] p-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                  Plan Ahead
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#1B1E19]">
                  Reserve Your Preferred Time
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#596055]">
                  Walk-ins are welcome based on availability, or reserve your Hair, Nail
                  Bar, or Aesthetics slot online before you arrive.
                </p>
              </div>
              <Link
                to="/book"
                className="mt-6 inline-flex items-center justify-center bg-[#3E4F39] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#2F3E2B]"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
