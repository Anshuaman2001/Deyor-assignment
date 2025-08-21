import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import QuickOverview from "@/components/QuickOverview";
import AccommodationSection from "@/components/AccommodationSection";
import ItinerarySection from "@/components/ItinerarySection";
import TransportationSection from "@/components/TransportationSection";
import InclusionsExclusions from "@/components/InclusionsExclusions";
import PaymentSection from "@/components/PaymentSection";
import TermsConditions from "@/components/TermsConditions";
import Footer from "@/components/Footer";

export default function TripItinerary() {
  return (
    <div className="font-inter bg-background text-text min-h-screen">
      <Header />
      <HeroSection />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <QuickOverview />
        <AccommodationSection />
        <ItinerarySection />
        <TransportationSection />
        <InclusionsExclusions />
        <PaymentSection />
        <TermsConditions />
      </main>
      
      <Footer />
      
      {/* Print Button */}
      <button 
        onClick={() => window.print()}
        className="fixed bottom-6 right-6 bg-primary text-white px-6 py-3 rounded-full shadow-lg hover:bg-primary/90 transition-colors duration-200 flex items-center z-50"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
        </svg>
        Print Itinerary
      </button>
    </div>
  );
}
