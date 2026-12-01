import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BookingRecord,
  BookingStatus,
  DEMO_OWNER_CREDENTIALS,
  INITIAL_SAMPLE_BOOKINGS,
  ServiceItem,
} from '../data/salonData';

interface CreateBookingInput {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  services: ServiceItem[];
  date: string;
  timeSlot: string;
  stylist: string;
  notes: string;
  demoPaymentMode: 'Pay at Salon' | 'Demo Advance Deposit';
}

interface SalonContextValue {
  selectedServices: ServiceItem[];
  addService: (service: ServiceItem) => void;
  removeService: (serviceId: string) => void;
  toggleService: (service: ServiceItem) => void;
  isServiceSelected: (serviceId: string) => boolean;
  clearSelectedServices: () => void;
  bookings: BookingRecord[];
  createBooking: (input: CreateBookingInput) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  isOwnerAuthenticated: boolean;
  loginOwner: (email: string, pin: string) => boolean;
  logoutOwner: () => void;
}

const SalonContext = createContext<SalonContextValue | null>(null);

const STORAGE_CART_KEY = 'myst_selected_services_v1';
const STORAGE_BOOKINGS_KEY = 'myst_demo_bookings_v1';
const STORAGE_OWNER_KEY = 'myst_owner_session_v1';

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? (JSON.parse(raw) as ServiceItem[]) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : INITIAL_SAMPLE_BOOKINGS;
    } catch {
      return INITIAL_SAMPLE_BOOKINGS;
    }
  });

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_OWNER_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(selectedServices));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServices]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const addService = (service: ServiceItem) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id) ? prev : [...prev, service]
    );
  };

  const removeService = (serviceId: string) => {
    setSelectedServices((prev) => prev.filter((s) => s.id !== serviceId));
  };

  const toggleService = (service: ServiceItem) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const isServiceSelected = (serviceId: string) =>
    selectedServices.some((s) => s.id === serviceId);

  const clearSelectedServices = () => setSelectedServices([]);

  const createBooking = (input: CreateBookingInput): BookingRecord => {
    const num = Math.floor(1050 + Math.random() * 8900);
    const newRecord: BookingRecord = {
      id: `MYST-${num}`,
      customerName: input.customerName.trim(),
      customerPhone: input.customerPhone.trim(),
      customerEmail: input.customerEmail.trim(),
      serviceIds: input.services.map((s) => s.id),
      serviceNames: input.services.map((s) => s.name),
      date: input.date,
      timeSlot: input.timeSlot,
      stylist: input.stylist,
      notes: input.notes.trim(),
      status: 'Pending',
      demoPaymentMode: input.demoPaymentMode,
      demoAmountPaid: input.demoPaymentMode === 'Demo Advance Deposit' ? 500 : 0,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newRecord, ...prev]);
    clearSelectedServices();
    return newRecord;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const loginOwner = (email: string, pin: string): boolean => {
    const ok =
      email.trim().toLowerCase() === DEMO_OWNER_CREDENTIALS.email.toLowerCase() &&
      pin.trim() === DEMO_OWNER_CREDENTIALS.pin;
    if (ok) {
      setIsOwnerAuthenticated(true);
      try {
        localStorage.setItem(STORAGE_OWNER_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    }
    return ok;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
    try {
      localStorage.removeItem(STORAGE_OWNER_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServices,
        addService,
        removeService,
        toggleService,
        isServiceSelected,
        clearSelectedServices,
        bookings,
        createBooking,
        updateBookingStatus,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export const useSalon = (): SalonContextValue => {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used inside SalonProvider');
  }
  return ctx;
};
