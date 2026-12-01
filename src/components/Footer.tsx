import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Clock } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t myst-hairline-light bg-[#191C17] text-[#F5F1E8] pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-10">
        <div className="grid gap-12 border-b myst-hairline-light pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-medium tracking-[0.2em] uppercase">
                {SALON_INFO.name}
              </span>
              <span className="text-sm text-[#8FA087]">{SALON_INFO.localName}</span>
            </div>
            <p className="mt-1 text-[10px] tracking-[0.26em] text-[#C59B5F] uppercase">
              {SALON_INFO.tagline}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D8D3C8]">
              {SALON_INFO.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border myst-hairline-light px-3.5 py-2 tracking-[0.12em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#3E4F39]"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/book"
                className="inline-flex items-center gap-1.5 bg-[#3E4F39] px-4 py-2 tracking-[0.12em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#4E6149]"
              >
                <span>Reserve Visit</span>
              </Link>
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#C59B5F] uppercase">
              Kompally Sanctuary
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8D3C8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8FA087]" />
                <span>{SALON_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8FA087]" />
                <a href={SALON_INFO.phoneHref} className="hover:text-[#F5F1E8]">
                  {SALON_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#8FA087]" />
                <span>Open Daily · {OPENING_HOURS[0].hours}</span>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#C59B5F] uppercase">
              Explore Pages
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#D8D3C8]">
              <Link to="/" className="hover:text-[#F5F1E8]">
                Home
              </Link>
              <Link to="/services" className="hover:text-[#F5F1E8]">
                Services Menu
              </Link>
              <Link to="/location" className="hover:text-[#F5F1E8]">
                Location & Hours
              </Link>
              <Link to="/contact" className="hover:text-[#F5F1E8]">
                Contact
              </Link>
              <Link to="/book" className="hover:text-[#F5F1E8]">
                Book Appointment
              </Link>
              <Link to="/owner-login" className="hover:text-[#F5F1E8]">
                Owner Portal
              </Link>
            </div>
            <p className="mt-6 text-xs text-[#8FA087]">
              {SALON_INFO.rating} ★ ({SALON_INFO.reviewCount} Google reviews) · {SALON_INFO.plusCode}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#8E938A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Myst Salon · Nails · Aesthetics, Kompally.</p>
          <p>Demo booking & owner portal run locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
};
