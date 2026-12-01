import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Instagram,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  FAQS,
  GALLERY_ITEMS,
  OPENING_HOURS,
  PACKAGES,
  REAL_REVIEWS,
  SALON_INFO,
  SERVICES,
  TEAM_MEMBERS,
} from '../data/salonData';
import { ServiceCard } from '../components/ServiceCard';

const POPULAR_SERVICES = SERVICES.filter((s) => s.popular).slice(0, 6);

const LOOKBOOK_PHOTOS = [
  {
    src: '/images/myst-selfie-mirror-spin-12.jpg',
    alt: 'Floral wavy mirror and Spin & Win station inside Myst',
    label: 'Reception & Mirror',
  },
  {
    src: '/images/myst-nail-art-pinstripe-07.jpg',
    alt: 'Finished glossy grey pinstripe gel nail art at Myst',
    label: 'Nail Art Studio',
  },
  {
    src: '/images/myst-menu-brochure-13.jpg',
    alt: 'Olive-sage quilted Myst Salon Nails Aesthetics menu brochure',
    label: 'Ritual Menu',
  },
  {
    src: '/images/myst-reception-desk-03.jpg',
    alt: 'Concrete reception desk and warm LED ribbon chandelier at Myst',
    label: 'Aesthetics Lounge',
  },
];

export const HomePage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <div>
      {/* 1. INSET ARCHITECTURAL HERO */}
      <section className="px-3 pt-4 pb-8 sm:px-6 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#191C17]">
          <div className="relative min-h-[540px] sm:min-h-[610px] lg:min-h-[650px]">
            <img
              src="/images/myst-exterior-twilight-01.jpg"
              alt="Myst standalone architectural building in Kompally at twilight"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141712]/90 via-[#141712]/55 to-[#141712]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/90 via-transparent to-transparent" />

            {/* Hero Content */}
            <div className="relative z-10 flex min-h-[540px] flex-col justify-between p-6 sm:min-h-[610px] sm:p-10 lg:min-h-[650px] lg:p-14">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 border myst-hairline-light bg-[#191C17]/65 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#F5F1E8] uppercase backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-[#C59B5F]" />
                  <span>{SALON_INFO.tagline}</span>
                </span>
                <span className="text-[11px] tracking-[0.2em] text-[#EAE4D7] uppercase">
                  {SALON_INFO.subTagline}
                </span>
              </div>

              <div className="my-auto grid items-end gap-8 py-10 lg:grid-cols-12">
                <div className="myst-reveal lg:col-span-7">
                  <p className="text-[11px] font-medium tracking-[0.26em] text-[#C59B5F] uppercase">
                    Bali-Inspired Beauty &amp; Aesthetic Sanctuary
                  </p>
                  <h1 className="mt-4 font-display text-4xl font-normal leading-[1.06] text-[#F5F1E8] sm:text-6xl lg:text-[66px]">
                    Architectural calm,
                    <br />
                    <em className="italic text-[#E4D4BA]">refined</em> beauty care.
                  </h1>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#E3DED3] sm:text-base">
                    {SALON_INFO.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to="/book"
                      className="inline-flex items-center gap-2.5 bg-[#3E4F39] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#4E6149]"
                    >
                      <span>Book Appointment</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 border myst-hairline-light bg-[#191C17]/50 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F5F1E8] uppercase backdrop-blur-sm transition-colors hover:bg-[#F5F1E8] hover:text-[#191C17]"
                    >
                      <span>Explore Services</span>
                    </Link>
                  </div>
                </div>

                {/* Floating Architectural Inset Card */}
                <div className="hidden justify-end lg:col-span-5 lg:flex">
                  <div className="w-64 border myst-hairline-light bg-[#191C17]/80 p-3 backdrop-blur-md">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src="/images/myst-spiral-staircase-02.jpg"
                        alt="Iconic olive-green spiral staircase inside Myst lobby"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#D8D3C8] uppercase">
                      <span>Inside Myst</span>
                      <span className="text-[#C59B5F]">Satyam Enclave</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Tabular Architectural Spec Bar */}
              <div className="grid grid-cols-1 gap-4 border-t myst-hairline-light pt-5 text-xs text-[#EAE4D7] sm:grid-cols-3">
                <div className="flex items-center gap-2.5">
                  <Star className="h-4 w-4 fill-[#C59B5F] text-[#C59B5F]" />
                  <span>
                    <strong className="font-semibold text-[#F5F1E8]">
                      {SALON_INFO.rating} ★
                    </strong>{' '}
                    ({SALON_INFO.reviewCount} Google Reviews)
                  </span>
                </div>
                <div className="sm:text-center">
                  <span className="tracking-[0.12em] uppercase text-[#D8D3C8]">
                    {SALON_INFO.clientele}
                  </span>
                </div>
                <div className="sm:text-right">
                  <span className="tracking-[0.12em] uppercase text-[#D8D3C8]">
                    Open Daily · {OPENING_HOURS[0].hours}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HAIRLINE QUICK-ACCESS STRIP */}
      <section className="border-y myst-hairline bg-[#EAE4D7]/60">
        <div className="mx-auto grid max-w-7xl divide-y myst-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              num: '01',
              title: 'Hair & Grooming',
              subtitle: 'Precision cuts, dimensional colour, hair spa & beard sculpting',
              to: '/services?category=Hair',
            },
            {
              num: '02',
              title: 'Nail Bar & Spa Lounge',
              subtitle: 'Gel polish, bespoke nail art, manicure & stone-wall pedicures',
              to: '/services?category=Nails',
            },
            {
              num: '03',
              title: 'Skin & Aesthetics Clinic',
              subtitle: 'Hydra facials, beauty drips & doctor-led skin rejuvenation',
              to: '/services?category=Skin+%26+Aesthetics',
            },
          ].map((item) => (
            <Link
              key={item.num}
              to={item.to}
              className="group flex items-start justify-between gap-4 px-6 py-7 transition-colors hover:bg-[#F5F1E8]"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#3E4F39] uppercase">
                  {item.num} · Department
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-[#1B1E19]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#596055]">
                  {item.subtitle}
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#3E4F39] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRIC EDITORIAL ABOUT MYST */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
              About The Sanctuary
            </p>
            <h2 className="mt-3 font-display text-4xl font-normal leading-tight text-[#1B1E19] sm:text-5xl">
              Designed to feel like stepping into Bali—right in Kompally.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#596055] sm:text-base">
              {SALON_INFO.architecturalNote}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#596055] sm:text-base">
              From our translucent sage glass-block hair spa room and green-marble nail bar to
              doctor-guided Hydra Facials and Beauty Drips, Myst welcomes women and men seven
              days a week for restorative, attentive care.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t myst-hairline pt-6">
              <div>
                <p className="font-display text-3xl font-medium text-[#3E4F39]">
                  {SALON_INFO.rating} ★
                </p>
                <p className="mt-1 text-xs text-[#596055]">
                  Across {SALON_INFO.reviewCount} verified Google reviews
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-medium text-[#3E4F39]">
                  9 AM – 9 PM
                </p>
                <p className="mt-1 text-xs text-[#596055]">
                  Open Monday through Sunday
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/location"
                className="inline-flex items-center gap-2 border border-[#1B1E19] px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#1B1E19] hover:text-[#F5F1E8]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Directions &amp; Hours</span>
              </Link>
            </div>
          </div>

          {/* Architectural Photo Composition (Real Myst Maps Photos) */}
          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-7">
            <div className="col-span-7 overflow-hidden rounded-t-full border myst-hairline bg-[#EAE4D7]">
              <img
                src="/images/myst-planters-entrance-14.jpg"
                alt="Tropical indoor planters and concrete reception entrance at Myst"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="overflow-hidden border myst-hairline">
                <img
                  src="/images/myst-skylight-corridor-10.jpg"
                  alt="Sunlit plant-filled skylight corridor inside Myst"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="border myst-hairline bg-[#EAE4D7] p-4">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                  Address
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1B1E19]">
                  {SALON_INFO.landmarkNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR RITUALS (DEEP OLIVE-OBSIDIAN CONTRAST BAND) */}
      <section className="bg-[#191C17] py-16 text-[#F5F1E8] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b myst-hairline-light pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C59B5F] uppercase">
                Guest Favourites
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
                Signature Salon, Nail &amp; Aesthetic Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border myst-hairline-light px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#3E4F39]"
            >
              <span>View Full Menu ({SERVICES.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} dark />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PACKAGES & VALUE CARD MENU */}
      <section className="border-b myst-hairline bg-[#EAE4D7]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
              Packages &amp; Privileges
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
              Curated Combos, Saree Draping &amp; Value Card
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#596055]">
              Planning a wedding celebration, a multi-service pamper session, or regular
              visits? Combine treatments or ask at reception for our Value Card.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between border myst-hairline bg-[#F5F1E8] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-[#3E4F39] px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-[#F5F1E8] uppercase">
                      {pkg.tag}
                    </span>
                    <span className="text-xs text-[#596055]">
                      {pkg.audience} · {pkg.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-medium text-[#1B1E19]">
                    {pkg.title}
                  </h3>
                  <ul className="mt-4 space-y-2 border-t myst-hairline pt-4 text-sm text-[#596055]">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3E4F39]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t myst-hairline pt-5">
                  <div>
                    <p className="text-xs font-semibold text-[#1B1E19]">
                      {pkg.priceDisplay}
                    </p>
                    <p className="text-[11px] text-[#596055]">{pkg.note}</p>
                  </div>
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-1.5 border border-[#3E4F39] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#3E4F39] uppercase transition-colors hover:bg-[#3E4F39] hover:text-[#F5F1E8]"
                  >
                    <span>Request Slot</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORK & SANCTUARY GALLERY (100% REAL GOOGLE MAPS PHOTOS) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
              Inside Myst Kompally
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
              Real Spaces &amp; Salon Craft
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#596055]">
            Photographed directly at Myst, Satyam Enclave — from our nail bar work to the
            open-air courtyard and spa lounges.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group overflow-hidden border myst-hairline bg-[#FAF7F0] ${
                idx === 0 || idx === 3 ? 'sm:row-span-1' : ''
              }`}
            >
              <div className="aspect-[4/5] overflow-hidden bg-[#222720]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-4">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#3E4F39] uppercase">
                  {item.category}
                </p>
                <p className="mt-1 font-display text-xl font-medium text-[#1B1E19]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#596055]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 7. MEET THE TEAM & REAL GOOGLE MAPS REVIEWS */}
      <section className="border-t myst-hairline bg-[#EAE4D7]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Team Row */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
                Meet The Team
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
                Specialists Praised by Our Guests
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#596055]">
              Stylists named in verified Google Maps reviews alongside role placeholders you
              can customize anytime in <code className="text-[#3E4F39]">salonData.ts</code>.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="border myst-hairline bg-[#F5F1E8] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#3E4F39]/30 bg-[#3E4F39] font-display text-xl font-medium text-[#F5F1E8]">
                    {member.initials}
                  </div>
                  <span
                    className={`px-2.5 py-1 text-[9px] font-medium tracking-[0.14em] uppercase ${
                      member.isPlaceholder
                        ? 'bg-[#EAE4D7] text-[#596055]'
                        : 'bg-[#3E4F39]/12 text-[#3E4F39]'
                    }`}
                  >
                    {member.isPlaceholder ? 'Placeholder' : 'Maps Mentioned'}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#1B1E19]">
                  {member.name}
                </h3>
                <p className="text-xs font-medium tracking-[0.1em] text-[#3E4F39] uppercase">
                  {member.role}
                </p>
                <p className="mt-1 text-xs font-medium text-[#1B1E19]">
                  {member.specialty}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#596055]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Real Reviews */}
          <div className="mt-20 border-t myst-hairline pt-16">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
                  Verified Google Maps Feedback
                </p>
                <h2 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
                  {SALON_INFO.rating} ★ from {SALON_INFO.reviewCount} Real Reviews
                </h2>
              </div>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#1B1E19] px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#1B1E19] hover:text-[#F5F1E8]"
              >
                <span>Read All on Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {REAL_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between border myst-hairline bg-[#FAF7F0] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[#C59B5F]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#596055]">
                        {rev.relativeTime}
                      </span>
                    </div>

                    {rev.serviceTag && (
                      <p className="mt-3 text-[10px] font-semibold tracking-[0.16em] text-[#3E4F39] uppercase">
                        {rev.serviceTag}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-[#1B1E19]">
                      “{rev.text}”
                    </p>

                    {rev.ownerReply && (
                      <div className="mt-4 border-l-2 border-[#3E4F39] bg-[#EAE4D7]/70 p-3 text-xs text-[#596055]">
                        <p className="font-semibold text-[#1B1E19]">
                          Owner response · {rev.ownerReply.relativeTime}
                        </p>
                        <p className="mt-1 leading-relaxed">{rev.ownerReply.text}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t myst-hairline pt-4">
                    <p className="text-sm font-semibold text-[#1B1E19]">{rev.author}</p>
                    {rev.badge && (
                      <p className="text-[11px] text-[#596055]">{rev.badge}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM LOOKBOOK & FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Social Lookbook */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
                  Instagram Lookbook
                </p>
                <h2 className="mt-2 break-words font-display text-2xl font-normal text-[#1B1E19] sm:text-4xl">
                  {SALON_INFO.socialLinks.instagramHandle}
                </h2>
                {SALON_INFO.socialLinks.isPlaceholder && (
                  <p className="mt-1 text-[11px] text-[#596055]">
                    Handle placeholder — update your Instagram URL in salonData.ts
                  </p>
                )}
              </div>
              <a
                href={SALON_INFO.socialLinks.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border myst-hairline px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase hover:border-[#3E4F39]"
              >
                <Instagram className="h-4 w-4 text-[#3E4F39]" />
                <span>Follow</span>
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {LOOKBOOK_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="group relative aspect-square overflow-hidden border myst-hairline bg-[#222720]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-[#191C17]/80 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#F5F1E8] uppercase backdrop-blur-sm">
                    {photo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal text-[#1B1E19] sm:text-4xl">
              Planning Your Visit
            </h2>

            <div className="mt-6 divide-y myst-hairline border-y myst-hairline">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-xl font-medium text-[#1B1E19]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#3E4F39] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#596055]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
