import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Service & Pricing Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Myst Kompally! I have a question about services and bookings.'
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b myst-hairline pb-8">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#3E4F39] uppercase">
          Get In Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-[#1B1E19] sm:text-5xl">
          Contact Myst Kompally
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#596055]">
          Reach our reception desk for service consultations, Value Card inquiries, saree
          draping group bookings, or aesthetics appointments.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <a
            href={SALON_INFO.phoneHref}
            className="flex items-start gap-4 border myst-hairline bg-[#FAF7F0] p-6 transition-colors hover:border-[#3E4F39]"
          >
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#3E4F39]" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                Call Reception
              </p>
              <p className="mt-1 font-display text-2xl font-medium text-[#1B1E19]">
                {SALON_INFO.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-[#596055]">
                Available daily · {OPENING_HOURS[0].hours}
              </p>
            </div>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-4 border myst-hairline bg-[#FAF7F0] p-6 transition-colors hover:border-[#3E4F39]"
          >
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#3E4F39]" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                WhatsApp Concierge
              </p>
              <p className="mt-1 font-display text-2xl font-medium text-[#1B1E19]">
                Chat on WhatsApp
              </p>
              <p className="mt-1 text-xs text-[#596055]">
                Quick inquiries for slots, hair colour &amp; skin consultations
              </p>
            </div>
          </a>

          <a
            href={`mailto:${SALON_INFO.email}`}
            className="flex items-start gap-4 border myst-hairline bg-[#FAF7F0] p-6 transition-colors hover:border-[#3E4F39]"
          >
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#3E4F39]" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                Email
              </p>
              <p className="mt-1 font-display text-2xl font-medium text-[#1B1E19]">
                {SALON_INFO.email}
              </p>
              <p className="mt-1 text-xs text-[#596055]">
                From Myst’s Kompally business card
              </p>
            </div>
          </a>

          <div className="flex items-start gap-4 border myst-hairline bg-[#EAE4D7] p-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#3E4F39]" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#3E4F39] uppercase">
                Address
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#1B1E19]">
                {SALON_INFO.address}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Inquiry Form (Demo Static Form) */}
        <div className="border myst-hairline bg-[#FAF7F0] p-6 sm:p-10 lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#3E4F39]" />
              <h2 className="mt-4 font-display text-3xl font-medium text-[#1B1E19]">
                Message Noted (Demo Preview)
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#596055]">
                Thank you, {name}. This static demo website does not run a mail server—for
                instant replies from Myst Kompally, please call{' '}
                <a href={SALON_INFO.phoneHref} className="underline">
                  {SALON_INFO.phoneDisplay}
                </a>{' '}
                or tap the WhatsApp button.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-6 border border-[#3E4F39] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#3E4F39] uppercase"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-display text-3xl font-medium text-[#1B1E19]">
                  Send an Inquiry
                </h2>
                <p className="mt-1 text-xs text-[#596055]">
                  Ask about aesthetic consultations, group saree draping, or Value Card
                  details.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                >
                  <option>Service &amp; Pricing Inquiry</option>
                  <option>Skin &amp; Aesthetics Consultation</option>
                  <option>Bridal &amp; Saree Draping Group Booking</option>
                  <option>Myst Value Card</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which services or dates you are considering..."
                  className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#3E4F39] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#2F3E2B]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
