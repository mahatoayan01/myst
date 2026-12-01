import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const FloatingActions: React.FC = () => {
  const { selectedServices } = useSalon();
  const { pathname } = useLocation();
  const isOwnerRoute = pathname.startsWith('/owner');

  if (isOwnerRoute) {
    return null;
  }

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Myst Kompally, I would like to inquire about an appointment.'
  )}`;

  return (
    <>
      {/* Floating WhatsApp & Call quick buttons */}
      <div className="fixed right-4 bottom-20 z-40 flex flex-col gap-2.5 md:right-6 md:bottom-6">
        <a
          href={SALON_INFO.phoneHref}
          aria-label={`Call Myst at ${SALON_INFO.phoneDisplay}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1B1E19]/15 bg-[#F5F1E8] text-[#1B1E19] shadow-lg transition-transform hover:scale-105"
        >
          <Phone className="h-4 w-4" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Myst on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3E4F39] text-[#F5F1E8] shadow-lg transition-transform hover:scale-105 hover:bg-[#2F3E2B]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Sticky Mobile "Book Now" Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t myst-hairline bg-[#191C17]/95 px-4 py-3 text-[#F5F1E8] backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.18em] text-[#C59B5F] uppercase">
              Myst · 9 AM–9 PM
            </p>
            <p className="truncate text-xs text-[#EAE4D7]">
              {selectedServices.length > 0
                ? `${selectedServices.length} ritual${selectedServices.length > 1 ? 's' : ''} selected`
                : 'Reserve hair, nails or aesthetics'}
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex shrink-0 items-center gap-2 bg-[#C78F7C] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#191C17] uppercase"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </>
  );
};
