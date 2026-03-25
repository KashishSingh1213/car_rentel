import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = {
    brand: {
      title: 'EON',
      description: 'Premium car rental service offering transparent pricing, well-maintained fleet, and exceptional customer support.',
      social: [
        { icon: Facebook, link: '#' },
        { icon: Twitter, link: '#' },
        { icon: Instagram, link: '#' },
        { icon: Linkedin, link: '#' },
      ],
    },
    quickLinks: [
      { label: 'Home', link: '#' },
      { label: 'Fleet', link: '#fleet' },
      { label: 'How It Works', link: '#how-it-works' },
      { label: 'Pricing', link: '#pricing' },
      { label: 'Reviews', link: '#reviews' },
      { label: 'Contact', link: '#contact' },
    ],
    carTypes: [
      { label: 'Budget Cars', link: '#' },
      { label: 'Sedans', link: '#' },
      { label: 'SUVs', link: '#' },
      { label: 'Luxury Vehicles', link: '#' },
      { label: 'Electric Cars', link: '#' },
      { label: 'Corporate Fleet', link: '#' },
    ],
    contact: [
      { icon: Phone, label: '+91 9876543210', text: 'Call us' },
      { icon: Mail, label: 'hello@eon.com', text: 'Email us' },
      {
        icon: MapPin,
        label: '123 Auto Park, Mumbai, India',
        text: 'Visit us',
      },
    ],
  };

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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-orange-gradient flex items-center justify-center font-outfit font-bold text-white">
                S
              </div>
              <span className="font-outfit text-xl font-bold text-black">EON</span>
            </div>
            <p className="text-black/70 font-space-grotesk text-sm leading-relaxed">
              {footerSections.brand.description}
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {footerSections.brand.social.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.link}
                    className="w-10 h-10 rounded-lg bg-white hover:bg-orange-primary/10 border border-slate-200 hover:border-orange-primary/50 flex items-center justify-center text-black/70 hover:text-orange-primary transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-outfit font-semibold text-black text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {footerSections.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.link}
                    className="text-black/70 hover:text-orange-primary transition-colors font-space-grotesk text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Car Types */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-outfit font-semibold text-black text-lg">Car Types</h4>
            <ul className="space-y-3">
              {footerSections.carTypes.map((car, index) => (
                <li key={index}>
                  <a
                    href={car.link}
                    className="text-black/70 hover:text-orange-primary transition-colors font-space-grotesk text-sm"
                  >
                    {car.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-outfit font-semibold text-black text-lg">Contact Us</h4>
            <ul className="space-y-4">
              {footerSections.contact.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <Icon size={20} className="text-orange-primary mt-0.5" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-black/70 font-space-grotesk text-sm">{item.text}</p>
                      <p className="text-black font-space-grotesk text-sm font-semibold">
                        {item.label}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-200"></div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-black/60 font-space-grotesk text-sm">
            © {currentYear} EON. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
