import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Rahul Kumar',
      role: 'Business Executive',
      rating: 5,
      quote: 'EON made my business travel so much easier. The cars are pristine and the service is exceptional. Highly recommended!',
      avatar: '👨‍💼',
    },
    {
      name: 'Priya Singh',
      role: 'Travel Enthusiast',
      rating: 5,
      quote: 'Amazing experience renting a car for our family road trip. The booking process was smooth and the car was perfect.',
      avatar: '👩‍🦰',
    },
    {
      name: 'Amit Patel',
      role: 'Corporate Buyer',
      rating: 5,
      quote: 'Best car rental service I\'ve used. Great prices, excellent support, and well-maintained vehicles. Will book again!',
      avatar: '👨‍💻',
    },
    {
      name: 'Neha Verma',
      role: 'Weekend Traveler',
      rating: 5,
      quote: 'EON offers the perfect balance of affordability and quality. Their 24/7 support was reassuring throughout my journey.',
      avatar: '👩‍🦱',
    },
    {
      name: 'Vikram Singh',
      role: 'Adventure Seeker',
      rating: 5,
      quote: 'Rented a luxury SUV for my mountain trip. The car was immaculate and the entire experience was fantastic!',
      avatar: '👨‍🦲',
    },
    {
      name: 'Sneha Gupta',
      role: 'Frequent Renter',
      rating: 5,
      quote: 'I use EON for all my car rental needs. Consistent quality, great customer service, and competitive pricing!',
      avatar: '👩‍🦲',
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
    <section id="reviews" className="bg-white py-24 px-6">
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
            What Our Customers Say
          </h2>
          <p className="text-black/75 font-space-grotesk max-w-2xl mx-auto text-lg">
            Thousands of satisfied customers trust EON for their car rental needs.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group"
            >
              <div className="bg-white p-8 rounded-2xl border border-slate-200 group-hover:border-orange-primary/50 transition-all duration-300 h-full flex flex-col shadow-sm">
                {/* Quote Icon */}
                <div className="mb-4 text-black/80 opacity-80 group-hover:opacity-100 transition-opacity">
                  <Quote size={24} />
                </div>

                {/* Quote Text */}
                <p className="text-black font-space-grotesk font-medium mb-6 flex-grow leading-relaxed">
                  <span className="text-black font-bold text-lg">"</span>
                  {review.quote}
                  <span className="text-black font-bold text-lg">"</span>
                </p>

                {/* Divider */}
                <div className="border-t border-slate-200 my-4"></div>

                {/* Rating & Author */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{review.avatar}</div>
                    <div>
                      <p className="font-outfit font-semibold text-black">{review.name}</p>
                      <p className="text-sm text-black/70 font-space-grotesk">{review.role}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-orange-primary fill-orange-primary"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
