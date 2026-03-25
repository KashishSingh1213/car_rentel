import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useBooking, locations } from '../context/BookingContext';

interface Particle {
  id: number;
  x: number;
  y: number;
}

const HeroSection = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const { booking, setSelectedLocation, setPickupDate, setReturnDate, openBookingModal, setStep } = useBooking();

  const handleFindRide = () => {
    if (!booking.selectedLocation || !booking.pickupDate || !booking.returnDate) {
      openBookingModal();
    } else {
      openBookingModal();
      setStep(2);
    }
  };

  useEffect(() => {
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setParticles(newParticles);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-navy-dark via-navy-dark to-navy-darker pt-32 pb-10 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full bg-orange-primary/40"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.6, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 1.5,
            }}
          />
        ))}
      </div>

      {/* Radial Glow Backgrounds */}
      <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-glow-orange blur-3xl opacity-40 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-glow-orange blur-3xl opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-10"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-block">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-primary/30 to-orange-primary/10 backdrop-blur-xl border border-orange-primary/60 flex items-center gap-2.5 w-fit hover:bg-gradient-to-r hover:from-orange-primary/40 hover:to-orange-primary/20 transition-all shadow-lg shadow-orange-primary/20 hover:shadow-orange-primary/40"
            >
              <motion.div 
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-orange-primary"
              ></motion.div>
              <span className="text-sm font-space-grotesk bg-gradient-to-r from-orange-primary to-orange-light bg-clip-text  font-bold">
                ✨ Premium Car Rental Service
              </span>
            </motion.div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl lg:text-7xl font-outfit font-bold leading-tight bg-gradient-to-r from-white via-white to-orange-primary/60 bg-clip-text text-transparent"
          >
            Your Car,{' '}
            <span className="bg-orange-gradient bg-clip-text text-transparent">Your Time
            </span>
            , Zero Hassle
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 font-space-grotesk max-w-lg leading-relaxed font-medium"
          >
            Transparent pricing. Doorstep delivery. Spotless cars. Experience the future of car rental with EON.
          </motion.p>

          {/* Booking Widget */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 space-y-6 hover:border-orange-primary/40 transition-all shadow-2xl shadow-orange-primary/10 hover:shadow-orange-primary/30"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.div whileHover={{ y: -2 }}>
                <label className="text-sm text-orange-primary font-space-grotesk block mb-3 font-bold uppercase tracking-wider">
                  📍 Pickup Location
                </label>
                <select
                  value={booking.selectedLocation?.id || ''}
                  onChange={(e) => {
                    const loc = locations.find(l => l.id === e.target.value);
                    setSelectedLocation(loc || null);
                  }}
                  className="w-full bg-gradient-to-br from-navy-darker/60 to-navy-darker/40 border border-white/20 rounded-lg px-4 py-3.5 text-black placeholder-gray-500 focus:outline-none focus:border-orange-primary focus:shadow-lg focus:shadow-orange-primary/40 transition-all duration-300 font-space-grotesk font-medium"
                >
                  <option value="" className="bg-navy-darker">Select location</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id} className="bg-navy-darker">{loc.name}</option>
                  ))}
                </select>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <label className="text-sm text-orange-primary font-space-grotesk block mb-3 font-bold uppercase tracking-wider">
                  📅 Pickup & Return Date
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={booking.pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-gradient-to-br from-navy-darker/60 to-navy-darker/40 border border-white/20 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-orange-primary focus:shadow-lg focus:shadow-orange-primary/40 transition-all duration-300 font-space-grotesk font-medium"
                  />
                  <input
                    type="date"
                    value={booking.returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-gradient-to-br from-navy-darker/60 to-navy-darker/40 border border-white/20 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-orange-primary focus:shadow-lg focus:shadow-orange-primary/40 transition-all duration-300 font-space-grotesk font-medium"
                  />
                </div>
              </motion.div>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleFindRide}
              className="w-full bg-gradient-to-r from-orange-primary to-orange-light text-white font-outfit font-bold py-4 rounded-xl hover:shadow-2xl hover:shadow-orange-primary/60 transition-all duration-300 flex items-center justify-center gap-2 group text-lg uppercase tracking-wide border border-orange-light/40"
            >
              Find Your Ride
              <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Side - Car & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-full flex flex-col items-center justify-center"
        >
          {/* Car Display Container */}
          <div className="relative w-full h-96 lg:h-[500px]">
            {/* Glow effect behind car */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-primary/20 blur-3xl rounded-full"></div>

            {/* Car Animation */}
            <motion.div
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative h-full flex items-center justify-center"
            >
              <div className="relative w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80"
                  alt="Luxury Sports Car"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-primary/20 via-transparent to-transparent rounded-full blur-2xl -z-10"></div>
              </div>
            </motion.div>
          </div>

          {/* Floating Stat Cards */}
          <div className="grid grid-cols-2 gap-4 w-full mt-8">
            {/* Customers Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.2,
              }}
              className="bg-white/8 backdrop-blur-xl p-6 rounded-2xl border border-white/10 text-center hover:bg-white/10 hover:border-orange-primary/50 transition-all"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-3xl font-outfit font-bold bg-orange-gradient bg-clip-text">10K+</span>
              </div>
              <p className="text-sm text-gray-400 font-space-grotesk">Happy Customers</p>
            </motion.div>

            {/* Rating Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.4,
              }}
              className="bg-white/8 backdrop-blur-xl p-6 rounded-2xl border border-white/10 text-center hover:bg-white/10 hover:border-orange-primary/50 transition-all"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-3xl font-outfit font-bold">4.9<span className="text-orange-primary">★</span></span>
              </div>
              <p className="text-sm text-gray-400 font-space-grotesk">Customer Rating</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
