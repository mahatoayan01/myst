import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  CreditCard,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import {
  BookingRecord,
  SERVICES,
  TEAM_MEMBERS,
  TIME_SLOTS,
} from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const getTodayIso = () => new Date().toISOString().split('T')[0];

export const BookAppointmentPage: React.FC = () => {
  const { selectedServices, addService, removeService, createBooking } = useSalon();

  const [date, setDate] = useState(getTodayIso());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [stylist, setStylist] = useState('Any Available Specialist');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [demoPaymentMode, setDemoPaymentMode] = useState<
    'Pay at Salon' | 'Demo Advance Deposit'
  >('Pay at Salon');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const stylistOptions = [
    'Any Available Specialist',
    ...TEAM_MEMBERS.map((m) => `${m.name} (${m.role})`),
  ];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedServices.length === 0) {
      setError('Please select at least one service before confirming.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }

    const record = createBooking({
      customerName,
      customerPhone,
      customerEmail,
      services: selectedServices,
      date,
      timeSlot,
      stylist,
      notes,
      demoPaymentMode,
    });
    setConfirmedBooking(record);
  };

  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="border myst-hairline bg-[#FAF7F0] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-[#3E4F39]">
            <CheckCircle2 className="h-8 w-8" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Demo Booking Recorded
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-normal text-[#1B1E19]">
            Thank you, {confirmedBooking.customerName}.
          </h1>
          <p className="mt-2 text-sm text-[#596055]">
            Reference ID: <strong className="text-[#1B1E19]">{confirmedBooking.id}</strong>{' '}
            · Status: <strong className="text-[#3E4F39]">{confirmedBooking.status}</strong>
          </p>

          <div className="mt-8 space-y-3 border-y myst-hairline py-6 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#596055]">Date &amp; Time</span>
              <span className="font-medium text-[#1B1E19]">
                {confirmedBooking.date} at {confirmedBooking.timeSlot}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#596055]">Preferred Specialist</span>
              <span className="font-medium text-[#1B1E19]">
                {confirmedBooking.stylist}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#596055]">Services</span>
              <span className="text-right font-medium text-[#1B1E19]">
                {confirmedBooking.serviceNames.join(', ')}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#596055]">Payment Mode (Demo)</span>
              <span className="font-medium text-[#1B1E19]">
                {confirmedBooking.demoPaymentMode}
                {confirmedBooking.demoAmountPaid > 0
                  ? ` (₹${confirmedBooking.demoAmountPaid} Demo)`
                  : ''}
              </span>
            </div>
          </div>

          <p className="mt-6 bg-[#EAE4D7] p-4 text-xs leading-relaxed text-[#596055]">
            <strong>Demo Notice:</strong> No real payment was charged and no live SMS was
            sent. This reservation has been added to the browser-stored Owner Dashboard so
            you can review and update its status immediately.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/owner-login"
              className="bg-[#3E4F39] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F1E8] uppercase"
            >
              View in Owner Dashboard
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="border border-[#1B1E19] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#1B1E19] uppercase"
            >
              Book Another Slot
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b myst-hairline pb-8">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
          Appointment &amp; Demo Checkout
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
          Reserve Your Myst Experience
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#596055]">
          Choose your services, preferred date, time slot, and stylist. Online checkout is
          a front-end demo only—no real payment is processed.
        </p>
      </div>

      <form onSubmit={handleConfirm} className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left: Booking Steps */}
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Selected Services */}
          <section className="border myst-hairline bg-[#FAF7F0] p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
                1. Selected Services ({selectedServices.length})
              </h2>
              <Link
                to="/services"
                className="text-xs font-semibold tracking-[0.14em] text-[#3E4F39] uppercase underline"
              >
                Browse Full Menu
              </Link>
            </div>

            {selectedServices.length > 0 ? (
              <ul className="mt-4 divide-y myst-hairline">
                {selectedServices.map((srv) => (
                  <li
                    key={srv.id}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1B1E19]">{srv.name}</p>
                      <p className="text-xs text-[#596055]">
                        {srv.category} · {srv.duration} · {srv.priceDisplay}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeService(srv.id)}
                      aria-label={`Remove ${srv.name}`}
                      className="p-2 text-[#596055] hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[#596055]">
                No services added yet. Pick quickly below or visit the Services page.
              </p>
            )}

            {/* Quick Add Services */}
            <div className="mt-5 border-t myst-hairline pt-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#596055] uppercase">
                Quick Add Popular Services
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICES.filter(
                  (s) => !selectedServices.some((sel) => sel.id === s.id)
                )
                  .slice(0, 6)
                  .map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => addService(srv)}
                      className="inline-flex items-center gap-1.5 border myst-hairline bg-[#F5F1E8] px-3 py-1.5 text-xs text-[#1B1E19] hover:border-[#3E4F39]"
                    >
                      <Plus className="h-3 w-3 text-[#3E4F39]" />
                      <span>{srv.name}</span>
                    </button>
                  ))}
              </div>
            </div>
          </section>

          {/* 2. Date, Time Slot & Stylist */}
          <section className="border myst-hairline bg-[#FAF7F0] p-6">
            <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
              2. Date, Time Slot &amp; Specialist
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="book-date"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Preferred Date
                </label>
                <div className="relative mt-2">
                  <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#3E4F39]" />
                  <input
                    id="book-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full border myst-hairline bg-[#F5F1E8] py-2.5 pr-4 pl-10 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="book-stylist"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Stylist / Specialist
                </label>
                <div className="relative mt-2">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#3E4F39]" />
                  <select
                    id="book-stylist"
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full border myst-hairline bg-[#F5F1E8] py-2.5 pr-4 pl-10 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                  >
                    {stylistOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase">
                Available Time Slots (9 AM – 9 PM Daily)
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {TIME_SLOTS.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`border py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#3E4F39] bg-[#3E4F39] text-[#F5F1E8]'
                          : 'myst-hairline bg-[#F5F1E8] text-[#1B1E19] hover:border-[#3E4F39]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Guest Details */}
          <section className="border myst-hairline bg-[#FAF7F0] p-6">
            <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
              3. Guest Details
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="guest-phone"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Mobile Number *
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 9XXXXXXXXX"
                  className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="guest-email"
                className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
              >
                Email (Optional)
              </label>
              <input
                id="guest-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="guest-notes"
                className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
              >
                Special Preferences (Optional)
              </label>
              <textarea
                id="guest-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hair length, skin sensitivity, saree draping timing..."
                className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-2.5 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
              />
            </div>
          </section>
        </div>

        {/* Right: Booking Summary & Demo Payment */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 border myst-hairline bg-[#191C17] p-6 text-[#F5F1E8] sm:p-8">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C59B5F] uppercase">
              Booking Summary
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal">
              Myst Kompally
            </h2>

            <div className="mt-6 space-y-3 border-y myst-hairline-light py-5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#C8C4B8]">Date</span>
                <span>{date}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#C8C4B8]">Time Slot</span>
                <span>{timeSlot}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#C8C4B8]">Specialist</span>
                <span className="text-right">{stylist}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#C8C4B8]">Selected Services</span>
                <span>{selectedServices.length}</span>
              </div>
            </div>

            {/* Demo Payment Selector */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C59B5F] uppercase">
                <CreditCard className="h-4 w-4" />
                <span>Payment Option (DEMO ONLY)</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C8C4B8]">
                Simulated checkout only — no real card, UPI, or money is processed.
              </p>

              <div className="mt-4 space-y-2.5">
                <label className="flex cursor-pointer items-start gap-3 border myst-hairline-light bg-[#222720] p-3.5 text-xs">
                  <input
                    type="radio"
                    name="paymentMode"
                    checked={demoPaymentMode === 'Pay at Salon'}
                    onChange={() => setDemoPaymentMode('Pay at Salon')}
                    className="mt-0.5 accent-[#C78F7C]"
                  />
                  <div>
                    <span className="font-semibold text-[#F5F1E8]">
                      Pay at Salon after Consultation
                    </span>
                    <p className="mt-0.5 text-[#C8C4B8]">
                      Final rates are shared by your stylist or aesthetician in-salon.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 border myst-hairline-light bg-[#222720] p-3.5 text-xs">
                  <input
                    type="radio"
                    name="paymentMode"
                    checked={demoPaymentMode === 'Demo Advance Deposit'}
                    onChange={() => setDemoPaymentMode('Demo Advance Deposit')}
                    className="mt-0.5 accent-[#C78F7C]"
                  />
                  <div>
                    <span className="font-semibold text-[#F5F1E8]">
                      Demo Advance Deposit (₹500 Demo)
                    </span>
                    <p className="mt-0.5 text-[#C8C4B8]">
                      Simulates an online booking deposit for the Owner Dashboard demo.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {error && (
              <div className="mt-5 flex items-start gap-2 border border-[#C78F7C] bg-[#C78F7C]/15 p-3 text-xs text-[#F5F1E8]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C78F7C]" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-6 w-full bg-[#C78F7C] py-3.5 text-xs font-semibold tracking-[0.18em] text-[#191C17] uppercase transition-colors hover:bg-[#D5A08E]"
            >
              Confirm Demo Appointment
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
