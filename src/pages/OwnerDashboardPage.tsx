import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Clock3,
  IndianRupee,
  LogOut,
  Users,
} from 'lucide-react';
import { BookingStatus } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS: BookingStatus[] = [
  'Pending',
  'Confirmed',
  'Completed',
  'Cancelled',
];

const STATUS_STYLE: Record<BookingStatus, string> = {
  Pending: 'bg-[#C59B5F]/20 text-[#7A5922] border-[#C59B5F]/40',
  Confirmed: 'bg-[#3E4F39]/15 text-[#2E3D29] border-[#3E4F39]/35',
  Completed: 'bg-[#191C17] text-[#F5F1E8] border-[#191C17]',
  Cancelled: 'bg-[#C78F7C]/20 text-[#8A4430] border-[#C78F7C]/40',
};

export const OwnerDashboardPage: React.FC = () => {
  const {
    bookings,
    updateBookingStatus,
    isOwnerAuthenticated,
    logoutOwner,
  } = useSalon();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');

  useEffect(() => {
    if (!isOwnerAuthenticated) {
      navigate('/owner-login', { replace: true });
    }
  }, [isOwnerAuthenticated, navigate]);

  const todayStr = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todaysBookings = bookings.filter((b) => b.date === todayStr);
    const todaysDemoRevenue = todaysBookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + b.demoAmountPaid, 0);
    const totalDemoRevenue = bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + b.demoAmountPaid, 0);
    const pendingCount = bookings.filter((b) => b.status === 'Pending').length;

    return {
      todaysCount: todaysBookings.length,
      todaysDemoRevenue,
      totalDemoRevenue,
      pendingCount,
      totalBookings: bookings.length,
    };
  }, [bookings, todayStr]);

  const filteredBookings = useMemo(() => {
    return statusFilter === 'All'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  if (!isOwnerAuthenticated) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b myst-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3E4F39] uppercase">
            Myst Owner Console · Sample &amp; Browser Demo Data
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal text-[#1B1E19]">
            Appointments &amp; Demo Payments
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            logoutOwner();
            navigate('/owner-login');
          }}
          className="inline-flex items-center gap-2 border border-[#1B1E19] px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:bg-[#1B1E19] hover:text-[#F5F1E8]"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border myst-hairline bg-[#FAF7F0] p-6">
          <div className="flex items-center justify-between text-[#3E4F39]">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
              Today’s Appointments
            </span>
            <CalendarCheck className="h-4 w-4" />
          </div>
          <p className="mt-3 font-display text-4xl font-medium text-[#1B1E19]">
            {stats.todaysCount}
          </p>
          <p className="mt-1 text-xs text-[#596055]">Scheduled for {todayStr}</p>
        </div>

        <div className="border myst-hairline bg-[#FAF7F0] p-6">
          <div className="flex items-center justify-between text-[#3E4F39]">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
              Today’s Demo Revenue
            </span>
            <IndianRupee className="h-4 w-4" />
          </div>
          <p className="mt-3 font-display text-4xl font-medium text-[#1B1E19]">
            ₹{stats.todaysDemoRevenue.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#596055]">
            Total demo deposits: ₹{stats.totalDemoRevenue.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="border myst-hairline bg-[#FAF7F0] p-6">
          <div className="flex items-center justify-between text-[#C59B5F]">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#596055]">
              Pending Confirmation
            </span>
            <Clock3 className="h-4 w-4" />
          </div>
          <p className="mt-3 font-display text-4xl font-medium text-[#1B1E19]">
            {stats.pendingCount}
          </p>
          <p className="mt-1 text-xs text-[#596055]">Awaiting status update</p>
        </div>

        <div className="border myst-hairline bg-[#191C17] p-6 text-[#F5F1E8]">
          <div className="flex items-center justify-between text-[#8FA087]">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
              All Demo Bookings
            </span>
            <Users className="h-4 w-4" />
          </div>
          <p className="mt-3 font-display text-4xl font-medium">
            {stats.totalBookings}
          </p>
          <p className="mt-1 text-xs text-[#C8C4B8]">Stored locally in browser</p>
        </div>
      </div>

      {/* Bookings Management Table */}
      <section className="mt-10 border myst-hairline bg-[#FAF7F0]">
        <div className="flex flex-col justify-between gap-4 border-b myst-hairline p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
              Online Bookings Queue
            </h2>
            <p className="text-xs text-[#596055]">
              Update status between Pending, Confirmed, Completed, and Cancelled.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', ...STATUS_OPTIONS] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`border px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase ${
                  statusFilter === status
                    ? 'border-[#3E4F39] bg-[#3E4F39] text-[#F5F1E8]'
                    : 'myst-hairline bg-[#F5F1E8] text-[#596055]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b myst-hairline bg-[#EAE4D7]/70 text-[10px] font-semibold tracking-[0.16em] text-[#596055] uppercase">
              <tr>
                <th className="px-6 py-3.5">Ref</th>
                <th className="px-6 py-3.5">Guest</th>
                <th className="px-6 py-3.5">Services</th>
                <th className="px-6 py-3.5">Date &amp; Slot</th>
                <th className="px-6 py-3.5">Specialist</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y myst-hairline">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-[#F5F1E8]/70">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-[#1B1E19]">
                    {booking.id}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#1B1E19]">{booking.customerName}</p>
                    <p className="text-xs text-[#596055]">{booking.customerPhone}</p>
                  </td>
                  <td className="px-6 py-4 text-xs text-[#1B1E19]">
                    {booking.serviceNames.join(', ')}
                  </td>
                  <td className="px-6 py-4 text-xs text-[#1B1E19]">
                    <p>{booking.date}</p>
                    <p className="text-[#596055]">{booking.timeSlot}</p>
                  </td>
                  <td className="px-6 py-4 text-xs text-[#596055]">{booking.stylist}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block border px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase ${
                        STATUS_STYLE[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      id={`booking-status-${booking.id}`}
                      name={`bookingStatus-${booking.id}`}
                      aria-label={`Change status for ${booking.id}`}
                      value={booking.status}
                      onChange={(e) =>
                        updateBookingStatus(booking.id, e.target.value as BookingStatus)
                      }
                      className="border myst-hairline bg-[#F5F1E8] px-2.5 py-1.5 text-xs text-[#1B1E19] focus:border-[#3E4F39] focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Demo Payment History */}
      <section className="mt-10 border myst-hairline bg-[#FAF7F0]">
        <div className="border-b myst-hairline p-6">
          <h2 className="font-display text-2xl font-medium text-[#1B1E19]">
            Demo Payment History
          </h2>
          <p className="text-xs text-[#596055]">
            Simulated deposit and pay-at-salon tracking for front-end demonstration only.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b myst-hairline bg-[#EAE4D7]/70 text-[10px] font-semibold tracking-[0.16em] text-[#596055] uppercase">
              <tr>
                <th className="px-6 py-3.5">Booking ID</th>
                <th className="px-6 py-3.5">Guest</th>
                <th className="px-6 py-3.5">Payment Mode</th>
                <th className="px-6 py-3.5">Demo Amount</th>
                <th className="px-6 py-3.5">Booking Status</th>
              </tr>
            </thead>
            <tbody className="divide-y myst-hairline">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="px-6 py-3.5 font-mono text-xs">{b.id}</td>
                  <td className="px-6 py-3.5 text-xs font-medium text-[#1B1E19]">
                    {b.customerName}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-[#596055]">
                    {b.demoPaymentMode}
                  </td>
                  <td className="px-6 py-3.5 text-xs font-semibold text-[#1B1E19]">
                    {b.demoAmountPaid > 0 ? `₹${b.demoAmountPaid} (Demo)` : '₹0 (At Salon)'}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-[#596055]">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
