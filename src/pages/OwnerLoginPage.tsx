import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, KeyRound, ShieldCheck } from 'lucide-react';
import { DEMO_OWNER_CREDENTIALS } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const OwnerLoginPage: React.FC = () => {
  const { isOwnerAuthenticated, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [email, setEmail] = useState(DEMO_OWNER_CREDENTIALS.email);
  const [pin, setPin] = useState(DEMO_OWNER_CREDENTIALS.pin);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOwnerAuthenticated) {
      navigate('/owner-dashboard', { replace: true });
    }
  }, [isOwnerAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (loginOwner(email, pin)) {
      navigate('/owner-dashboard');
    } else {
      setError('Invalid demo credentials. Use the demo email and PIN shown below.');
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 lg:py-24">
      <div className="border myst-hairline bg-[#FAF7F0] p-8 sm:p-10">
        <div className="flex items-center gap-2.5 text-[#3E4F39]">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            Owner Portal (Front-End Demo)
          </span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-normal text-[#1B1E19]">
          Owner Sign In
        </h1>
        <p className="mt-2 text-sm text-[#596055]">
          Access Myst’s demo booking queue, update appointment statuses, and inspect
          simulated payment records.
        </p>

        {/* Demo Credentials Box */}
        <div className="mt-6 border border-[#3E4F39]/25 bg-[#EAE4D7] p-4 text-xs">
          <p className="font-semibold tracking-[0.14em] text-[#3E4F39] uppercase">
            Demo Login Credentials
          </p>
          <p className="mt-1.5 text-[#1B1E19]">
            Email: <code>{DEMO_OWNER_CREDENTIALS.email}</code>
          </p>
          <p className="mt-0.5 text-[#1B1E19]">
            PIN: <code>{DEMO_OWNER_CREDENTIALS.pin}</code>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="owner-email"
              className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
            >
              Owner Email
            </label>
            <input
              id="owner-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="owner-pin"
              className="block text-[11px] font-semibold tracking-[0.16em] text-[#596055] uppercase"
            >
              Demo PIN / Password
            </label>
            <input
              id="owner-pin"
              type="password"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="mt-2 w-full border myst-hairline bg-[#F5F1E8] px-4 py-3 text-sm text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-xs text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 bg-[#3E4F39] py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#2F3E2B]"
          >
            <KeyRound className="h-4 w-4" />
            <span>Enter Owner Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  );
};
