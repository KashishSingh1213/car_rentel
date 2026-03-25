import { BookingProvider } from './context/BookingContext';
import { Navbar, HeroSection, TrustBar, Fleet, HowItWorks, WhyChooseUs, FeaturedDeal, Reviews, CorporateCTA, Footer, BookingModal, WhatsAppButton } from './components';

function App() {
  return (
    <BookingProvider>
      <div className="bg-bg-dark text-text-light">
        <Navbar />
        <HeroSection />
        <TrustBar />
        <Fleet />
        <HowItWorks />
        <WhyChooseUs />
        <FeaturedDeal />
        <Reviews />
        <CorporateCTA />
        <Footer />
        <BookingModal />
        <WhatsAppButton />
      </div>
    </BookingProvider>
  );
}

export default App;
