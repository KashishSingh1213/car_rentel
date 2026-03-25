import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, CreditCard, User, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useBooking, locations } from '../context/BookingContext';
import PaymentProcessor from './PaymentProcessor';

const cars = [
  { category: 'Budget', price: '₹800', priceValue: 800, image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&q=80', color: '#3b82f6' },
  { category: 'Sedan', price: '₹1,200', priceValue: 1200, image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&q=80', color: '#8b5cf6' },
  { category: 'Premium SUV', price: '₹2,000', priceValue: 2000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&q=80', color: '#ec4899' },
  { category: 'Luxury', price: '₹4,000', priceValue: 4000, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80', color: '#f59e0b' },
  { category: 'Electric', price: '₹1,500', priceValue: 1500, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80', color: '#10b981' },
];

const paymentModes = [
  { id: 'upi', name: 'UPI', icon: '📱', description: 'Pay via GPay, PhonePe, Paytm' },
  { id: 'card', name: 'Debit/Credit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', name: 'Net Banking', icon: '🏦', description: 'All major banks supported' },
  { id: 'cash', name: 'Cash on Delivery', icon: '💵', description: 'Pay when you receive car' },
];

const BookingModal = () => {
  const { booking, setSelectedLocation, setPickupDate, setReturnDate, setSelectedCar, setPaymentMode, setCustomerDetails, closeBookingModal, setStep } = useBooking();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [showPaymentProcessor, setShowPaymentProcessor] = useState(false);

  const handleClose = () => {
    closeBookingModal();
    setStep(1);
    setShowConfirmation(false);
  };

  const handleCarSelect = (car: typeof cars[0]) => {
    setSelectedCar(car);
    setStep(3);
  };

  const handlePaymentSelect = (mode: string) => {
    setPaymentMode(mode);
  };

  const handleConfirmBooking = () => {
    setCustomerDetails(customerName, customerPhone, customerEmail);
    // Open payment processor first
    setShowPaymentProcessor(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentProcessor(false);
    // Generate booking ID
    const id = 'SWF' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setBookingId(id);
    setShowConfirmation(true);
    setStep(4);
  };

  const calculateTotal = () => {
    if (!booking.selectedCar || !booking.pickupDate || !booking.returnDate) return 0;
    const pickup = new Date(booking.pickupDate);
    const drop = new Date(booking.returnDate);
    const days = Math.ceil((drop.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24)) || 1;
    return booking.selectedCar.priceValue * days;
  };

  const today = new Date().toISOString().split('T')[0];
  const isDateRangeValid =
    !!booking.pickupDate &&
    !!booking.returnDate &&
    new Date(booking.returnDate).getTime() >= new Date(booking.pickupDate).getTime();

  const formatDateLabel = (date: string) =>
    new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  const selectedLocation = booking.selectedLocation;
  const mapPreviewUrl = selectedLocation
    ? `https://www.google.com/maps?q=${selectedLocation.latitude},${selectedLocation.longitude}&z=15&output=embed`
    : 'https://www.google.com/maps?q=India&z=5&output=embed';

  const openMapsUrl = selectedLocation
    ? `https://www.google.com/maps/search/?api=1&query=${selectedLocation.latitude},${selectedLocation.longitude}`
    : 'https://www.google.com/maps';

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h3 className="text-2xl font-outfit font-bold text-white mb-6">Select Location & Dates</h3>
      
      {/* Location Selection */}
      <div>
        <label className="text-sm text-gray-300 font-space-grotesk block mb-3 font-semibold">
          <MapPin size={16} className="inline mr-2" />Pickup Location
        </label>
        <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc)}
              className={`p-3 rounded-lg border text-left transition-all ${
                booking.selectedLocation?.id === loc.id
                  ? 'border-orange-primary bg-orange-primary/20'
                  : 'border-white/10 bg-white/5 hover:border-white/30'
              }`}
            >
              <p className="text-white font-semibold">{loc.name}</p>
              <p className="text-xs text-gray-400">{loc.address}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-sm text-gray-300 font-space-grotesk">
            {selectedLocation ? `${selectedLocation.name} - ${selectedLocation.address}` : 'Select a location to preview on map'}
          </p>
          <a
            href={openMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-orange-primary hover:text-orange-300 transition-colors"
          >
            Open in Google Maps
          </a>
        </div>
        <iframe
          title="Pickup location map"
          src={mapPreviewUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-52 w-full rounded-lg border border-white/10"
        />
      </div>

      {/* Date Selection */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-300 font-space-grotesk block mb-3 font-semibold">
            <Calendar size={16} className="inline mr-2" />Pickup Date
          </label>
          <input
            type="date"
            value={booking.pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            min={today}
            style={{ colorScheme: 'dark' }}
            className="w-full bg-navy-darker/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-primary transition-colors [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-90 hover:[&::-webkit-calendar-picker-indicator]:opacity-100"
          />
          {booking.pickupDate && (
            <p className="mt-2 text-xs text-orange-primary">Selected: {formatDateLabel(booking.pickupDate)}</p>
          )}
        </div>
        <div>
          <label className="text-sm text-gray-300 font-space-grotesk block mb-3 font-semibold">
            <Calendar size={16} className="inline mr-2" />Return Date
          </label>
          <input
            type="date"
            value={booking.returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            min={booking.pickupDate || today}
            style={{ colorScheme: 'dark' }}
            className="w-full bg-navy-darker/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-primary transition-colors [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-90 hover:[&::-webkit-calendar-picker-indicator]:opacity-100"
          />
          {booking.returnDate && (
            <p className="mt-2 text-xs text-orange-primary">Selected: {formatDateLabel(booking.returnDate)}</p>
          )}
        </div>
      </div>

      <button
        onClick={() => setStep(2)}
        disabled={!booking.selectedLocation || !isDateRangeValid}
        className="w-full bg-orange-gradient text-white font-outfit font-semibold py-4 rounded-lg hover:shadow-xl hover:shadow-orange-primary/60 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue to Car Selection <ArrowRight size={20} />
      </button>
      {booking.pickupDate && booking.returnDate && !isDateRangeValid && (
        <p className="text-xs text-red-400">Return date must be the same or after pickup date.</p>
      )}
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-outfit font-bold text-white">Select Your Car</h3>
        <button onClick={() => setStep(1)} className="text-orange-primary flex items-center gap-1">
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Selected Location & Dates Summary */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <MapPin size={14} className="text-orange-primary" />
          <span>{booking.selectedLocation?.name}</span>
        </div>
        <div className="flex items-center gap-4 text-gray-400 text-sm">
          <span>📅 {booking.pickupDate} → {booking.returnDate}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        {cars.map((car) => (
          <button
            key={car.category}
            onClick={() => handleCarSelect(car)}
            className="bg-white/5 p-4 rounded-xl border border-white/10 hover:border-orange-primary/50 transition-all text-left"
          >
            <img src={car.image} alt={car.category} className="w-full h-32 object-cover rounded-lg mb-3" />
            <h4 className="text-white font-semibold">{car.category}</h4>
            <p className="text-orange-primary font-bold">{car.price}/day</p>
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-outfit font-bold text-white">Payment & Details</h3>
        <button onClick={() => setStep(2)} className="text-orange-primary flex items-center gap-1">
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Booking Summary */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <div className="flex items-center gap-4 mb-4">
          <img src={booking.selectedCar?.image} alt="" className="w-20 h-16 object-cover rounded-lg" />
          <div>
            <h4 className="text-white font-semibold">{booking.selectedCar?.category}</h4>
            <p className="text-orange-primary font-bold">{booking.selectedCar?.price}/day</p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-4 flex justify-between">
          <span className="text-gray-400">Total Amount</span>
          <span className="text-white font-bold text-xl">₹{calculateTotal()}</span>
        </div>
      </div>

      {/* Payment Mode Selection */}
      <div>
        <label className="text-sm text-gray-300 font-space-grotesk block mb-3 font-semibold flex items-center gap-2">
          <CreditCard size={16} /> Payment Mode
        </label>
        <div className="grid grid-cols-2 gap-3">
          {paymentModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => handlePaymentSelect(mode.id)}
              className={`p-4 rounded-lg border text-left transition-all ${
                booking.paymentMode === mode.id
                  ? 'border-orange-primary bg-orange-primary/20'
                  : 'border-white/10 bg-white/5 hover:border-white/30'
              }`}
            >
              <p className="text-lg mb-1">{mode.icon} {mode.name}</p>
              <p className="text-xs text-gray-400">{mode.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Customer Details */}
      <div>
        <label className="text-sm text-gray-300 font-space-grotesk block mb-3 font-semibold flex items-center gap-2">
          <User size={16} /> Your Details
        </label>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Full Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full bg-navy-darker/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-primary"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full bg-navy-darker/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-primary"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full bg-navy-darker/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-primary"
          />
        </div>
      </div>

      <button
        onClick={handleConfirmBooking}
        disabled={!booking.paymentMode || !customerName || !customerPhone || !customerEmail}
        className="w-full bg-orange-gradient text-white font-outfit font-semibold py-4 rounded-lg hover:shadow-xl hover:shadow-orange-primary/60 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Confirm Booking <CheckCircle size={20} />
      </button>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={40} className="text-green-500" />
      </div>
      <h3 className="text-3xl font-outfit font-bold text-white mb-4">Booking Confirmed!</h3>
      <p className="text-gray-400 mb-6">Your booking ID is</p>
      <p className="text-2xl font-bold text-orange-primary mb-8">{bookingId}</p>
      
      <div className="bg-white/5 rounded-xl p-6 border border-white/10 text-left mb-6">
        <h4 className="text-white font-semibold mb-4">Booking Details</h4>
        <div className="space-y-2 text-sm">
          <p className="text-gray-400">Location: <span className="text-white">{booking.selectedLocation?.name}</span></p>
          <p className="text-gray-400">Pickup: <span className="text-white">{booking.pickupDate}</span></p>
          <p className="text-gray-400">Return: <span className="text-white">{booking.returnDate}</span></p>
          <p className="text-gray-400">Car: <span className="text-white">{booking.selectedCar?.category}</span></p>
          <p className="text-gray-400">Payment: <span className="text-white capitalize">{booking.paymentMode}</span></p>
          <p className="text-gray-400">Total: <span className="text-orange-primary font-bold">₹{calculateTotal()}</span></p>
        </div>
      </div>

      <button
        onClick={handleClose}
        className="bg-orange-gradient text-white font-outfit font-semibold px-8 py-3 rounded-lg hover:shadow-xl hover:shadow-orange-primary/60 transition-all"
      >
        Done
      </button>
    </motion.div>
  );

  if (!booking.isBookingModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-navy-dark border border-white/10 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          {/* Progress Steps */}
          {!showConfirmation && (
            <div className="flex items-center justify-center gap-4 mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    booking.step >= step ? 'bg-orange-primary text-white' : 'bg-white/10 text-gray-400'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-0.5 ${booking.step > step ? 'bg-orange-primary' : 'bg-white/10'}`} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Step Content */}
          {showConfirmation ? renderStep4() : (
            <AnimatePresence mode="wait">
              {booking.step === 1 && renderStep1()}
              {booking.step === 2 && renderStep2()}
              {booking.step === 3 && renderStep3()}
            </AnimatePresence>
          )}
        </motion.div>
      </motion.div>
      
      {/* Payment Processor Overlay */}
      <PaymentProcessor
        isOpen={showPaymentProcessor}
        onClose={() => setShowPaymentProcessor(false)}
        onSuccess={handlePaymentSuccess}
        amount={calculateTotal()}
        paymentMode={booking.paymentMode}
        customerName={customerName}
      />
    </AnimatePresence>
  );
};

export default BookingModal;