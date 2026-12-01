import React from 'react';
import { Check, Clock, Plus } from 'lucide-react';
import { ServiceItem } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

interface ServiceCardProps {
  service: ServiceItem;
  dark?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, dark = false }) => {
  const { isServiceSelected, toggleService } = useSalon();
  const selected = isServiceSelected(service.id);

  return (
    <article
      className={`group flex flex-col justify-between border transition-colors ${
        dark
          ? 'myst-hairline-light bg-[#222720] text-[#F5F1E8] hover:border-[#8FA087]/50'
          : 'myst-hairline bg-[#FAF7F0] text-[#1B1E19] hover:border-[#3E4F39]/50'
      }`}
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#2A3027]">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="bg-[#191C17]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[#F5F1E8] uppercase backdrop-blur-sm">
              {service.category}
            </span>
            {service.isSampleImage && (
              <span className="bg-[#F5F1E8]/90 px-2 py-1 text-[9px] font-medium tracking-[0.12em] text-[#596055] uppercase">
                Sample image
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] uppercase">
            <span
              className={`inline-flex items-center gap-1.5 ${
                dark ? 'text-[#8FA087]' : 'text-[#596055]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {service.duration}
            </span>
            {service.popular && (
              <span className="text-[#C78F7C] font-semibold">Guest Favourite</span>
            )}
          </div>

          <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
            {service.name}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              dark ? 'text-[#C8C4B8]' : 'text-[#596055]'
            }`}
          >
            {service.description}
          </p>
        </div>
      </div>

      <div
        className={`flex items-center justify-between gap-3 border-t px-5 py-4 sm:px-6 ${
          dark ? 'myst-hairline-light' : 'myst-hairline'
        }`}
      >
        <div>
          <p
            className={`text-[10px] tracking-[0.16em] uppercase ${
              dark ? 'text-[#8FA087]' : 'text-[#596055]'
            }`}
          >
            Rate
          </p>
          <p className="text-xs font-medium">{service.priceDisplay}</p>
        </div>

        <button
          type="button"
          onClick={() => toggleService(service)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
            selected
              ? 'bg-[#C78F7C] text-[#191C17]'
              : dark
                ? 'bg-[#3E4F39] text-[#F5F1E8] hover:bg-[#4E6149]'
                : 'border border-[#3E4F39] text-[#3E4F39] hover:bg-[#3E4F39] hover:text-[#F5F1E8]'
          }`}
        >
          {selected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>Add to Booking</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
