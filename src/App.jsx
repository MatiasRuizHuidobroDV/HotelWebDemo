import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Rooms from './components/Rooms';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import Footer from './components/Footer';
import hotelData from './data/hotel';

function App() {
  return (
    <div className="min-h-screen bg-brand-50 text-brand-800">
      <Navbar />
      <main>
        <Hero data={hotelData.hero} />
        <Highlights items={hotelData.highlights} />
        <Rooms rooms={hotelData.rooms} />
        <Location data={hotelData.location} />
        <Reviews testimonials={hotelData.reviews} />
        <Booking data={hotelData.booking} email={hotelData.contact.email} phone={hotelData.contact.phone} />
      </main>
      <Footer contact={hotelData.contact} />
    </div>
  );
}

export default App;
