import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const FeaturedDeal = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 5,
    hours: 12,
    minutes: 30,
    seconds: 45,
  });
  const { setSelectedCar, openBookingModal, setStep } = useBooking();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <motion.div 
      whileHover={{ scale: 1.08, y: -6 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center gap-2"
    >
      <motion.div 
        animate={{ boxShadow: ['0 0 10px rgba(255, 140, 0, 0.3)', '0 0 20px rgba(255, 140, 0, 0.5)', '0 0 10px rgba(255, 140, 0, 0.3)'] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-gradient-to-br from-orange-primary/40 to-orange-primary/10 border-2 border-orange-primary/80 flex items-center justify-center shadow-lg"
      >
        <motion.span 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-2xl md:text-3xl font-outfit font-bold text-white"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </motion.div>
      <motion.span 
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-xs md:text-sm font-space-grotesk font-bold text-white uppercase tracking-widest"
      >
        {label}
      </motion.span>
    </motion.div>
  );

  return (
    <section className="bg-navy-darker bg-gradient-to-br from-navy-dark via-navy-darker to-navy-dark py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, type: 'spring', damping: 25 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl group"
        >
          {/* Animated Glow backgrounds */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-glow-orange blur-3xl opacity-30 -z-10"
          ></motion.div>
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            className="absolute -bottom-32 -right-32 w-96 h-96 bg-glow-orange blur-3xl opacity-20 -z-10"
          ></motion.div>

          <div className="bg-gradient-to-br from-white/8 to-white/5 backdrop-blur-xl border border-white/20 group-hover:border-white/30 p-12 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center shadow-2xl shadow-orange-primary/10 transition-all duration-500">
            {/* Left Side - Car Image */}
            <motion.div
              initial={{ opacity: 0, x: -30, rotateY: 20 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="flex items-center justify-center order-2 lg:order-1 perspective"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-orange-gradient blur-2xl opacity-40 rounded-3xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80"
                  alt="Premium Luxury Car"
                  className="relative w-full h-80 object-cover rounded-2xl drop-shadow-2xl shadow-2xl shadow-orange-primary/40 hover:shadow-orange-primary/60 transition-all duration-500"
                />
              </div>
            </motion.div>

            {/* Right Side - Deal Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8 order-1 lg:order-2"
            >
              {/* Badge */}
              <div className="inline-block px-4 py-2 rounded-full bg-orange-primary/20 border border-orange-primary/50">
                <span className="text-sm font-outfit font-semibold text-orange-primary">
                  Limited Time Offer
                </span>
              </div>

              {/* Title */}
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-outfit font-bold bg-gradient-to-r from-white via-white to-orange-primary/80 bg-clip-text text-transparent leading-tight"
              >
                Luxury Car Deal of the Month
              </motion.h2>

              {/* Description */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-gray-300 font-space-grotesk text-lg leading-relaxed"
              >
                Get up to 30% discount on luxury vehicles. Book now and experience premium comfort at
                unbeatable prices.
              </motion.p>

              {/* Countdown Timer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-orange-primary/15 to-orange-primary/5 border border-orange-primary/40 rounded-2xl p-6 backdrop-blur-sm"
              >
                <motion.p 
                  animate={{ color: ['#ffffff', '#ff8c00', '#ffffff'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-sm md:text-base font-space-grotesk font-bold text-white mb-4 uppercase tracking-wider"
                >
                  ⏱️ Limited Offer Ends In:
                </motion.p>
                <div className="grid grid-cols-4 gap-3 md:gap-4">
                  <TimeUnit value={timeLeft.days} label="Days" />
                  <TimeUnit value={timeLeft.hours} label="Hours" />
                  <TimeUnit value={timeLeft.minutes} label="Minutes" />
                  <TimeUnit value={timeLeft.seconds} label="Seconds" />
                </div>
              </motion.div>

              {/* Discount Badge */}
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-4 bg-gradient-to-r from-orange-primary/20 to-orange-primary/10 border border-orange-primary/50 rounded-xl p-4"
              >
                <motion.div 
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-5xl font-outfit font-bold text-white"
                >
                  30%
                </motion.div>
                <div>
                  <p className="text-white font-outfit font-bold text-lg">Discount</p>
                  <p className="text-gray-200 font-space-grotesk text-sm">On luxury vehicles</p>
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedCar({
                    category: 'Luxury',
                    price: '₹4,000',
                    priceValue: 2800, // Discounted price
                    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
                    color: '#f59e0b'
                  });
                  openBookingModal();
                  setStep(3);
                }}
                className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-orange-primary to-orange-light text-white font-outfit font-bold rounded-xl hover:shadow-2xl hover:shadow-orange-primary/60 transition-all duration-300 flex items-center justify-center gap-2 group text-lg uppercase tracking-wide border border-orange-light/40"
              >
                Book This Deal
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedDeal;
