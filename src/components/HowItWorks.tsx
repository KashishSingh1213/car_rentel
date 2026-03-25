import { motion } from 'framer-motion';
import { Search, Calendar, MapPin } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Car',
      description: 'Browse our extensive collection of premium vehicles and select the perfect car for your needs.',
      icon: Search,
      color: '#6366F1', // Primary Indigo
    },
    {
      number: '02',
      title: 'Book Instantly',
      description: 'Complete your booking in minutes with our simple and transparent booking process. No hidden fees.',
      icon: Calendar,
      color: '#8B5CF6', // Secondary Purple
    },
    {
      number: '03',
      title: 'Hit the Road',
      description: 'Pick up your car and enjoy the freedom of the open road with 24/7 support always available.',
      icon: MapPin,
      color: '#06B6D4', // Accent Cyan
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.7,
        type: 'spring' as const,
        damping: 20,
        stiffness: 100
      },
    },
  };

  return (
    <section id="how-it-works" className="bg-gradient-to-b from-bg-dark via-bg-dark to-bg-dark py-24 px-6 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10"
      />
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1],
          scale: [1.2, 1, 1.2]
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block px-6 py-2 rounded-full bg-primary/20 border border-primary/50 mb-6"
          >
            <span className="text-sm font-space-grotesk font-bold text-primary uppercase tracking-wider">✨ Simple Process</span>
          </motion.div>
          <motion.h2 
            className="text-5xl md:text-6xl font-outfit font-bold text-text-light mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-text-light font-space-grotesk max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Book your ride in three simple steps and experience the convenience of premium car rental.
          </motion.p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.05 }}
                transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                className="relative group"
              >
                {/* Dynamic glow effect based on card color */}
                <motion.div
                  animate={{ 
                    opacity: [0, 0.3, 0],
                    scale: [0.8, 1.2, 0.8]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -inset-1 rounded-2xl blur-xl -z-10"
                  style={{ background: `linear-gradient(135deg, ${step.color}40 0%, ${step.color}10 100%)` }}
                />

                <motion.div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border-2 border-white/10 group-hover:border-white/30 transition-all duration-500 overflow-hidden"
                  whileHover={{
                    borderColor: step.color,
                    boxShadow: `0 20px 40px ${step.color}40`
                  }}
                >
                  {/* Background gradient overlay on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{ background: `linear-gradient(135deg, ${step.color}20 0%, transparent 100%)` }}
                  />

                  {/* Number Badge */}
                  <motion.div
                    animate={{ 
                      y: [0, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    className="inline-block mb-6 relative"
                  >
                    <motion.div 
                      className="w-16 h-16 rounded-full flex items-center justify-center font-outfit text-2xl font-bold text-white relative"
                      style={{ background: `linear-gradient(135deg, ${step.color}FF, ${step.color}CC)` }}
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {step.number}
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        animate={{ boxShadow: [`0 0 20px ${step.color}40`, `0 0 40px ${step.color}80`, `0 0 20px ${step.color}40`] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Icon */}
                  <motion.div 
                    className="mb-6 group-hover:text-white transition-colors duration-300"
                    style={{ color: step.color }}
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    animate={{ y: [0, -3, 0] }}
                  >
                    <Icon size={40} strokeWidth={1.5} />
                  </motion.div>

                  {/* Content */}
                  <motion.h3 
                    className="text-2xl font-outfit font-bold text-text-light mb-4 relative z-10"
                    whileHover={{ 
                      color: step.color,
                      textShadow: `0 0 20px ${step.color}80`
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {step.title}
                  </motion.h3>
                  <motion.p 
                    className="text-text-secondary font-space-grotesk leading-relaxed relative z-10"
                    whileHover={{ color: '#CBD5E1' }}
                    transition={{ duration: 0.3 }}
                  >
                    {step.description}
                  </motion.p>

                  {/* Animated line indicator */}
                  <motion.div
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                    className="h-1 rounded-full mt-6 relative z-10"
                    style={{ 
                      background: `linear-gradient(90deg, ${step.color}FF, transparent)`
                    }}
                  />

                  {/* Connector line (hidden on last item) */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-gradient-to-r from-primary/60 via-secondary/60 to-accent/60"
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
