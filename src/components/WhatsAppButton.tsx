import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const phoneNumber = '919876543210'; // Replace with your actual WhatsApp business number (include country code)
  const message = 'Hello, I want to know more about your services.';
  
  // Create WhatsApp link with pre-filled message
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handleWhatsAppClick = () => {
    window.open(whatsappLink, '_blank');
  };

  return (
    <>
      {/* WhatsApp Button */}
      <motion.div
        className="fixed bottom-8 right-8 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring', damping: 20 }}
      >
        <motion.button
          onClick={handleWhatsAppClick}
          className="relative w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-2xl shadow-green-500/50 flex items-center justify-center hover:shadow-xl hover:shadow-green-400/60 transition-all duration-300 group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Pulse animation background */}
          <motion.div
            className="absolute inset-0 rounded-full bg-green-500 opacity-0"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* WhatsApp Icon SVG */}
          <motion.div
            className="relative z-10 text-white"
            animate={{ 
              y: [0, -4, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.909 1.251l-.06.03-3.85.585 1.559-4.823c-.24-.369-.37-.822-.37-1.3 0-1.41 1.146-2.557 2.557-2.557 1.41 0 2.557 1.146 2.557 2.557 0 1.28-.934 2.382-2.215 2.547m5.108 5.441c2.514 0 4.55-2.035 4.55-4.55s-2.035-4.55-4.55-4.55c-2.515 0-4.55 2.035-4.55 4.55s2.036 4.55 4.55 4.55z" />
            </svg>
          </motion.div>

          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
            animate={{ 
              x: ['100%', '-100%'],
              opacity: [0, 0.3, 0]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 1
            }}
          />
        </motion.button>

        {/* Tooltip */}
        <motion.div
          className="absolute bottom-20 right-0 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap font-space-grotesk font-medium shadow-lg opacity-0 pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          Chat with us on WhatsApp
          <div className="absolute bottom-0 right-6 w-3 h-3 bg-gray-900 transform rotate-45 -translate-y-1.5" />
        </motion.div>
      </motion.div>

      {/* Mobile responsive tooltip */}
      <motion.div
        className="fixed bottom-28 right-8 z-40 bg-green-600 text-white text-xs px-3 py-1.5 rounded-full font-space-grotesk font-medium opacity-0 pointer-events-none md:hidden"
        animate={{ 
          opacity: [0.7, 1, 0.7],
          y: [0, -5, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          delay: 2
        }}
      >
        Message us!
      </motion.div>
    </>
  );
};

export default WhatsAppButton;
