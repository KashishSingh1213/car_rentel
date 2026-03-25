import { motion } from 'framer-motion';
import { DollarSign, Truck, Wrench, Headphones, Clock, Trash2 } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'No hidden fees. See exactly what you pay upfront with our clear pricing model.',
    },
    {
      icon: Truck,
      title: 'Doorstep Delivery',
      description: 'Get your car delivered to your location for added convenience and flexibility.',
    },
    {
      icon: Wrench,
      title: 'Well-Maintained Fleet',
      description: 'Our vehicles are regularly serviced and in pristine condition for your safety.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support team ready to assist you anytime, anywhere.',
    },
    {
      icon: Clock,
      title: 'Flexible Plans',
      description: 'Choose from hourly, daily, weekly, or monthly rental plans to suit your needs.',
    },
    {
      icon: Trash2,
      title: 'Easy Cancellation',
      description: 'Change your plans anytime with our hassle-free cancellation policy.',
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-outfit font-bold text-black mb-6">
            Why Choose Us
          </h2>
          <p className="text-black/75 font-space-grotesk max-w-2xl mx-auto text-lg">
            We provide the best car rental experience with exceptional service and premium vehicles.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -8 }}
                className="group"
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-white p-8 rounded-2xl border border-slate-200 group-hover:border-blue-900/50 transition-all duration-300 h-full shadow-[0_8px_30px_rgba(15,23,42,0.08)] group-hover:shadow-[0_16px_40px_rgba(15,23,42,0.24)]">
                  <div className="absolute -top-16 -right-16 h-36 w-36 rounded-full bg-blue-100/70 blur-2xl group-hover:bg-blue-200/80 transition-colors" />

                  {/* Icon */}
                  <div className="inline-block mb-6 p-4 bg-white rounded-xl border border-slate-200 group-hover:border-orange-primary/60 transition-colors shadow-sm">
                    <Icon
                      size={28}
                      className="text-black group-hover:scale-110 transition-transform"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-outfit font-semibold text-black mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-black/80 font-space-grotesk leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
