import { motion } from 'framer-motion';
import { Users, Star, Shield, Headphones } from 'lucide-react';

const TrustBar = () => {
  const stats = [
    {
      icon: Users,
      label: '10,000+ Happy Customers',
      value: 'Trusted by thousands',
    },
    {
      icon: Star,
      label: '4.9★ Average Rating',
      value: 'Excellent service',
    },
    {
      icon: Shield,
      label: 'Zero Hidden Fees',
      value: 'Transparent pricing',
    },
    {
      icon: Headphones,
      label: '24/7 Customer Support',
      value: 'Always available',
    },
  ];

  return (
    <section className="bg-navy-dark border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="flex items-center gap-4 p-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-orange-primary/20 text-orange-primary group-hover:bg-orange-primary/30 transition-colors">
                      <Icon size={26} />
                    </div>
                  </div>
                  <div>
                    <p className="font-outfit font-semibold text-white text-base">{stat.label}</p>
                    <p className="font-space-grotesk text-gray-400 text-sm mt-1">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
