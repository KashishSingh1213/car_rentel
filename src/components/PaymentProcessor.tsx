import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CreditCard, Smartphone, Building, Banknote, CheckCircle, XCircle, Shield } from 'lucide-react';

interface PaymentProcessorProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  paymentMode: string;
  customerName: string;
}

const PaymentProcessor = ({ isOpen, onClose, onSuccess, amount, paymentMode, customerName }: PaymentProcessorProps) => {
  const [step, setStep] = useState<'options' | 'processing' | 'success' | 'failed'>('options');
  const [selectedOption, setSelectedOption] = useState('');
  
  // Simulate payment processing
  const processPayment = () => {
    setStep('processing');
    setTimeout(() => {
      // 90% success rate simulation
      if (Math.random() > 0.1) {
        setStep('success');
      } else {
        setStep('failed');
      }
    }, 3000);
  };

  const getPaymentModeConfig = () => {
    switch (paymentMode) {
      case 'upi':
        return {
          title: 'UPI Payment',
          icon: Smartphone,
          options: [
            { id: 'gpay', name: 'Google Pay', icon: '📱' },
            { id: 'phonepe', name: 'PhonePe', icon: '📲' },
            { id: 'paytm', name: 'Paytm', icon: '💳' },
            { id: 'bhim', name: 'BHIM UPI', icon: '🏦' },
          ]
        };
      case 'card':
        return {
          title: 'Card Payment',
          icon: CreditCard,
          options: [
            { id: 'visa', name: 'Visa', icon: '💳' },
            { id: 'mastercard', name: 'Mastercard', icon: '💳' },
            { id: 'rupay', name: 'RuPay', icon: '🇮🇳' },
          ]
        };
      case 'netbanking':
        return {
          title: 'Net Banking',
          icon: Building,
          options: [
            { id: 'sbi', name: 'SBI', icon: '🏦' },
            { id: 'hdfc', name: 'HDFC', icon: '🏦' },
            { id: 'icici', name: 'ICICI', icon: '🏦' },
            { id: 'axis', name: 'Axis Bank', icon: '🏦' },
          ]
        };
      case 'cash':
        return {
          title: 'Cash on Delivery',
          icon: Banknote,
          options: [
            { id: 'cod', name: 'Pay when car is delivered', icon: '🚗' },
          ]
        };
      default:
        return { title: 'Payment', icon: CreditCard, options: [] };
    }
  };

  const config = getPaymentModeConfig();

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handlePayNow = () => {
    if (paymentMode === 'cash') {
      // Cash on delivery doesn't need processing
      setStep('success');
    } else {
      processPayment();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-navy-dark border border-white/10 rounded-2xl p-6 w-full max-w-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Lock size={18} className="text-green-500" />
              <span className="text-gray-400 text-sm">Secure Payment</span>
            </div>
            <div className="flex items-center gap-1 text-orange-primary">
              <Shield size={16} />
              <span className="text-xs font-semibold">Verified</span>
            </div>
          </div>

          {/* Amount Display */}
          <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
            <p className="text-gray-400 text-sm mb-1">Amount to Pay</p>
            <p className="text-3xl font-outfit font-bold text-white">₹{amount.toLocaleString()}</p>
            {customerName && <p className="text-xs text-gray-500 mt-1">Paying as {customerName}</p>}
          </div>

          <AnimatePresence mode="wait">
            {step === 'options' && (
              <motion.div
                key="options"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-white font-outfit font-semibold text-lg mb-4 flex items-center gap-2">
                  <config.icon size={20} className="text-orange-primary" />
                  {config.title}
                </h3>

                {paymentMode !== 'cash' && (
                  <div className="space-y-3 mb-6">
                    {config.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleOptionSelect(option.id)}
                        className={`w-full p-4 rounded-xl border flex items-center gap-3 transition-all ${
                          selectedOption === option.id
                            ? 'border-orange-primary bg-orange-primary/20'
                            : 'border-white/10 bg-white/5 hover:border-white/30'
                        }`}
                      >
                        <span className="text-2xl">{option.icon}</span>
                        <span className="text-white font-medium">{option.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                {paymentMode === 'cash' && (
                  <div className="bg-orange-primary/20 border border-orange-primary/50 rounded-xl p-4 mb-6">
                    <p className="text-white text-center">
                      You will pay ₹{amount.toLocaleString()} when the car is delivered to your location.
                    </p>
                  </div>
                )}

                <button
                  onClick={handlePayNow}
                  disabled={paymentMode !== 'cash' && !selectedOption}
                  className="w-full bg-orange-gradient text-white font-outfit font-bold py-4 rounded-xl hover:shadow-xl hover:shadow-orange-primary/60 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {paymentMode === 'cash' ? 'Confirm Booking' : `Pay ₹${amount.toLocaleString()}`}
                </button>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center py-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-orange-primary/30 border-t-orange-primary rounded-full mx-auto mb-6"
                />
                <h3 className="text-white font-outfit font-semibold text-xl mb-2">Processing Payment</h3>
                <p className="text-gray-400">
                  {paymentMode === 'upi' && 'Redirecting to UPI app...'}
                  {paymentMode === 'card' && 'Verifying card details...'}
                  {paymentMode === 'netbanking' && 'Connecting to bank...'}
                  {paymentMode === 'cash' && 'Confirming your booking...'}
                </p>
                <div className="mt-4 flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <Lock size={14} />
                  <span>Do not refresh or close</span>
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={40} className="text-green-500" />
                </motion.div>
                <h3 className="text-white font-outfit font-bold text-2xl mb-2">Payment Successful!</h3>
                <p className="text-gray-400 mb-6">
                  {paymentMode === 'cash' 
                    ? 'Your booking has been confirmed!' 
                    : 'Your payment has been processed successfully!'}
                </p>
                <div className="bg-white/5 rounded-xl p-4 mb-6 text-left">
                  <p className="text-gray-400 text-sm">Amount Paid</p>
                  <p className="text-green-500 font-bold text-xl">₹{amount.toLocaleString()}</p>
                </div>
                <button
                  onClick={onSuccess}
                  className="bg-orange-gradient text-white font-outfit font-semibold px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-orange-primary/50"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {step === 'failed' && (
              <motion.div
                key="failed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <XCircle size={40} className="text-red-500" />
                </div>
                <h3 className="text-white font-outfit font-bold text-2xl mb-2">Payment Failed</h3>
                <p className="text-gray-400 mb-6">
                  There was an issue processing your payment. Please try again.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('options')}
                    className="flex-1 bg-white/10 text-white font-outfit font-semibold py-3 rounded-xl border border-white/20 hover:bg-white/20"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 bg-red-500/20 text-red-400 font-outfit font-semibold py-3 rounded-xl border border-red-500/50"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          {step === 'options' && (
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-xs">
              <Lock size={12} />
              <span>256-bit SSL encrypted payment</span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentProcessor;