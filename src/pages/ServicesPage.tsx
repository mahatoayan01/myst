import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  ServiceCategory,
} from '../data/salonData';
import { ServiceCard } from '../components/ServiceCard';
import { useSalon } from '../context/SalonContext';

export const ServicesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as
    | 'All'
    | ServiceCategory
    | null;
  const activeCategory: 'All' | ServiceCategory =
    initialCategory && SERVICE_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'All';

  const [query, setQuery] = useState('');
  const { selectedServices } = useSalon();

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'All' || service.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const handleCategoryChange = (category: 'All' | ServiceCategory) => {
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Page Header */}
      <div className="border-b myst-hairline pb-8">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
          Myst Service Directory
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
              Hair, Nails, Spa &amp; Aesthetics
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#596055]">
              Select one or multiple treatments to build your appointment request. Exact
              pricing is confirmed on consultation at Myst Kompally or editable directly
              in <code className="text-[#3E4F39]">src/data/salonData.ts</code>.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#596055]" />
            <input
              id="service-search"
              name="serviceSearch"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatments..."
              aria-label="Search salon services"
              className="w-full border myst-hairline bg-[#FAF7F0] py-2.5 pr-4 pl-10 text-sm text-[#1B1E19] placeholder:text-[#596055] focus:border-[#3E4F39] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Service Categories"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`border px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'border-[#3E4F39] bg-[#3E4F39] text-[#F5F1E8]'
                    : 'myst-hairline bg-[#FAF7F0] text-[#596055] hover:border-[#3E4F39] hover:text-[#1B1E19]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Services Banner */}
      {selectedServices.length > 0 && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#3E4F39]/30 bg-[#3E4F39] p-5 text-[#F5F1E8] sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-[#C59B5F]" />
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase">
                {selectedServices.length} Service
                {selectedServices.length > 1 ? 's' : ''} Added to Booking
              </p>
              <p className="mt-0.5 text-xs text-[#D8D3C8]">
                {selectedServices.map((s) => s.name).join(' · ')}
              </p>
            </div>
          </div>
          <Link
            to="/book"
            className="inline-flex shrink-0 items-center gap-2 bg-[#C78F7C] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#191C17] uppercase transition-colors hover:bg-[#D5A08E]"
          >
            <span>Proceed to Booking</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="mt-12 border myst-hairline bg-[#FAF7F0] p-12 text-center">
          <p className="font-display text-2xl text-[#1B1E19]">
            No matching treatments found
          </p>
          <p className="mt-2 text-sm text-[#596055]">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
            className="mt-5 border border-[#3E4F39] px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#3E4F39] uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};
