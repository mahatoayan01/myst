import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, Menu, ShieldCheck, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerAuthenticated } = useSalon();

  return (
    <header className="sticky top-0 z-40 border-b myst-hairline bg-[#F5F1E8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: MYST Wordmark + Mist Halo Emblem */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Myst Home"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3E4F39]/35 bg-[#3E4F39] text-[10px] font-semibold tracking-[0.2em] text-[#F5F1E8] transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            M
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-medium tracking-[0.22em] text-[#1B1E19] uppercase">
              {SALON_INFO.name}
            </span>
            <span className="mt-0.5 text-[9px] font-medium tracking-[0.26em] text-[#596055] uppercase">
              {SALON_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Center: Architectural Tracked Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#3E4F39] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#3E4F39]'
                    : 'text-[#596055] hover:text-[#1B1E19]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Owner Access + Book Appointment */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to={isOwnerAuthenticated ? '/owner-dashboard' : '/owner-login'}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#596055] uppercase transition-colors hover:text-[#1B1E19]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#3E4F39]" />
            <span>{isOwnerAuthenticated ? 'Dashboard' : 'Owner'}</span>
          </Link>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 border border-[#3E4F39] bg-[#3E4F39] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#2F3E2B]"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Appointment</span>
            {selectedServices.length > 0 && (
              <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C78F7C] px-1.5 text-[10px] font-semibold text-[#191C17]">
                {selectedServices.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border myst-hairline p-2 text-[#1B1E19] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t myst-hairline bg-[#F5F1E8] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `border-b myst-hairline py-2.5 text-xs font-medium tracking-[0.18em] uppercase ${
                    isActive ? 'text-[#3E4F39]' : 'text-[#1B1E19]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="border-b myst-hairline py-2.5 text-xs font-medium tracking-[0.18em] text-[#1B1E19] uppercase"
            >
              Book Appointment ({selectedServices.length})
            </Link>
            <Link
              to={isOwnerAuthenticated ? '/owner-dashboard' : '/owner-login'}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-2.5 text-xs font-medium tracking-[0.18em] text-[#596055] uppercase"
            >
              <ShieldCheck className="h-4 w-4 text-[#3E4F39]" />
              <span>{isOwnerAuthenticated ? 'Owner Dashboard' : 'Owner Login'}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
