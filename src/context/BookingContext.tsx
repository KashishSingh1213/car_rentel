import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Location {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  available: boolean;
}

export interface Car {
  category: string;
  price: string;
  priceValue: number;
  image: string;
  color: string;
}

export interface BookingState {
  selectedLocation: Location | null;
  pickupDate: string;
  returnDate: string;
  selectedCar: Car | null;
  paymentMode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  isBookingModalOpen: boolean;
  step: number; // 1: Location/Date, 2: Select Car, 3: Payment, 4: Confirmation
}

interface BookingContextType {
  booking: BookingState;
  setSelectedLocation: (location: Location | null) => void;
  setPickupDate: (date: string) => void;
  setReturnDate: (date: string) => void;
  setSelectedCar: (car: Car | null) => void;
  setPaymentMode: (mode: string) => void;
  setCustomerDetails: (name: string, phone: string, email: string) => void;
  openBookingModal: () => void;
  closeBookingModal: () => void;
  setStep: (step: number) => void;
  resetBooking: () => void;
}

const locations: Location[] = [
  { id: '1', name: 'Mumbai Central', address: 'Near Station, Mumbai', latitude: 18.9692, longitude: 72.8194, available: true },
  { id: '2', name: 'Delhi Airport', address: 'IGI Airport Terminal 3', latitude: 28.5562, longitude: 77.1000, available: true },
  { id: '3', name: 'Bangalore Whitefield', address: 'ITPL Main Gate', latitude: 12.9855, longitude: 77.7480, available: true },
  { id: '4', name: 'Chennai City Center', address: 'T Nagar, Chennai', latitude: 13.0418, longitude: 80.2341, available: true },
  { id: '5', name: 'Hyderabad Gachibowli', address: 'Cyberabad', latitude: 17.4401, longitude: 78.3489, available: true },
  { id: '6', name: 'Pune Koregaon Park', address: 'Koregaon Park', latitude: 18.5362, longitude: 73.8930, available: true },
  { id: '7', name: 'Kolkata Park Street', address: 'Park Street Area', latitude: 22.5521, longitude: 88.3522, available: true },
  { id: '8', name: 'Ahmedabad SG Highway', address: 'SG Highway', latitude: 23.0815, longitude: 72.5252, available: true },
];

const defaultBooking: BookingState = {
  selectedLocation: null,
  pickupDate: '',
  returnDate: '',
  selectedCar: null,
  paymentMode: '',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  isBookingModalOpen: false,
  step: 1,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [booking, setBooking] = useState<BookingState>(defaultBooking);

  const setSelectedLocation = (location: Location | null) => {
    setBooking((prev) => ({ ...prev, selectedLocation: location }));
  };

  const setPickupDate = (date: string) => {
    setBooking((prev) => ({ ...prev, pickupDate: date }));
  };

  const setReturnDate = (date: string) => {
    setBooking((prev) => ({ ...prev, returnDate: date }));
  };

  const setSelectedCar = (car: Car | null) => {
    setBooking((prev) => ({ ...prev, selectedCar: car }));
  };

  const setPaymentMode = (mode: string) => {
    setBooking((prev) => ({ ...prev, paymentMode: mode }));
  };

  const setCustomerDetails = (name: string, phone: string, email: string) => {
    setBooking((prev) => ({ 
      ...prev, 
      customerName: name, 
      customerPhone: phone, 
      customerEmail: email 
    }));
  };

  const openBookingModal = () => {
    setBooking((prev) => ({ ...prev, isBookingModalOpen: true }));
  };

  const closeBookingModal = () => {
    setBooking((prev) => ({ ...prev, isBookingModalOpen: false }));
  };

  const setStep = (step: number) => {
    setBooking((prev) => ({ ...prev, step }));
  };

  const resetBooking = () => {
    setBooking(defaultBooking);
  };

  return (
    <BookingContext.Provider 
      value={{
        booking,
        setSelectedLocation,
        setPickupDate,
        setReturnDate,
        setSelectedCar,
        setPaymentMode,
        setCustomerDetails,
        openBookingModal,
        closeBookingModal,
        setStep,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export { locations };