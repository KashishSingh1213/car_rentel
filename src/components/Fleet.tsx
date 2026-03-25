import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const Fleet = () => {
  const { setSelectedCar, openBookingModal, setStep } = useBooking();
  const cars = [
    {
      category: 'Budget',
      price: '₹800',
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&q=80',
      color: '#3b82f6',
    },
    {
      category: 'Sedan',
      price: '₹1,200',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&q=80',
      color: '#8b5cf6',
    },
    {
      category: 'Premium SUV',
      price: '₹2,000',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&q=80',
      color: '#ec4899',
    },
    {
      category: 'Luxury',
      price: '₹4,000',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80',
      color: '#f59e0b',
    },
    {
      category: 'Electric',
      price: '₹1,500',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80',
      color: '#10b981',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="fleet" className="bg-white py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, type: 'spring', damping: 25 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div className="inline-block px-5 py-2.5 rounded-full bg-amber-50 border-2 border-amber-400 mb-6">
            <span className="text-sm font-space-grotesk font-bold text-amber-900 uppercase tracking-wider">🚗 Choose Your Perfect Ride</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-outfit font-bold text-black mb-6"
          >
            Premium Fleet Collection
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-700 font-space-grotesk max-w-2xl mx-auto text-lg font-medium"
          >
            Select from our premium collection of well-maintained vehicles, each specially curated for your comfort and style.
          </motion.p>
        </motion.div>

        {/* Car Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {cars.map((car, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -16, scale: 1.04 }}
              transition={{ duration: 0.3, type: 'spring', damping: 20 }}
              className="group relative cursor-pointer"
            >
              {/* Animated Glow overlay on hover */}
              <motion.div
                className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300 -z-10"
                animate={{ boxShadow: 'none' }}
                style={{
                  background: `linear-gradient(135deg, #d97706 0%, #b45309 100%)`,
                }}
              ></motion.div>

              <div className="relative bg-white border-2 border-gray-200 group-hover:border-amber-400 p-6 rounded-2xl transition-all duration-300 h-full flex flex-col justify-between shadow-lg shadow-gray-200/50 group-hover:shadow-2xl group-hover:shadow-amber-200/50">
                {/* Car Image Container */}
                <div className="relative overflow-hidden rounded-xl mb-5 h-48 bg-gray-100 group-hover:bg-gray-50 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 z-10"></div>
                  <img
                    src={car.image}
                    alt={car.category}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                  />
                </div>

                {/* Car Details */}
                <div className="flex-grow space-y-4">
                  <motion.h3 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl font-outfit font-bold text-black text-center group-hover:text-amber-900 transition-colors"
                  >
                    {car.category}
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="text-center text-gray-600 font-space-grotesk text-sm group-hover:text-gray-800 transition-colors"
                  >
                    Premium comfort included
                  </motion.p>
                </div>

                {/* Price Badge */}
                <div className="text-center mb-6">
                  <motion.p 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl font-outfit font-bold text-amber-900"
                  >
                    {car.price}
                  </motion.p>
                </div>

                {/* Button */}
                <motion.button 
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCar({
                      category: car.category,
                      price: car.price,
                      priceValue: parseInt(car.price.replace(/[^0-9]/g, '')),
                      image: car.image,
                      color: car.color
                    });
                    openBookingModal();
                    setStep(3);
                  }}
                  className="w-full px-4 py-3 font-outfit font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn text-white uppercase tracking-wide border-2 border-amber-600 hover:shadow-lg bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                >
                  Book Now
                  <ArrowRight
                    size={18}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Fleet;
