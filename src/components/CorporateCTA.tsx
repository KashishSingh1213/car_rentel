import { motion } from 'framer-motion';
import { ArrowRight, Building2 } from 'lucide-react';

const CorporateCTA = () => {
  return (
    <section className="bg-navy-dark py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Glow Effects */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-glow-orange blur-3xl opacity-30 -z-10"></div>
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-glow-orange blur-3xl opacity-20 -z-10"></div>

          <div className="bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-xl border border-white/20 p-12 md:p-16 text-center space-y-8">
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="flex justify-center text-orange-primary"
            >
              <Building2 size={48} />
            </motion.div>

            {/* Headline */}
            <h2 className="text-3xl md:text-5xl font-outfit font-bold text-white">
              Corporate Fleet Solutions
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-300 font-space-grotesk max-w-2xl mx-auto">
              Looking for bulk car rentals for your corporation? EON offers customized fleet
              solutions with special discounts, dedicated support, and flexible terms tailored for
              corporate clients.
            </p>

            {/* Benefits List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <p className="font-outfit font-semibold text-orange-primary">Bulk Discounts</p>
                <p className="text-sm text-gray-400 font-space-grotesk">Up to 40% off for large orders</p>
              </div>
              <div className="space-y-2">
                <p className="font-outfit font-semibold text-orange-primary">Dedicated Manager</p>
                <p className="text-sm text-gray-400 font-space-grotesk">Personal support team assigned</p>
              </div>
              <div className="space-y-2">
                <p className="font-outfit font-semibold text-orange-primary">Flexible Terms</p>
                <p className="text-sm text-gray-400 font-space-grotesk">Custom billing & payment options</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="px-8 py-3 bg-orange-gradient text-white font-outfit font-semibold rounded-lg hover:shadow-lg hover:shadow-orange-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group">
                Contact Sales Team
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-3 bg-white/10 text-white font-outfit font-semibold rounded-lg border border-white/20 hover:border-orange-primary/50 hover:bg-white/20 transition-all duration-300">
                Download Brochure
              </button>
            </div>

            {/* Contact Info */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400 font-space-grotesk">
                Email: <span className="text-orange-primary">corporate@eon.com</span> | Phone:{' '}
                <span className="text-orange-primary">+91 9876543210</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CorporateCTA;
