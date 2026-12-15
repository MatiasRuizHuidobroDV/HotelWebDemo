import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Rooms from './components/Rooms';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import Footer from './components/Footer';
import hotelData from './data/hotel';
import { useRoute } from './router';

function App() {
  const path = useRoute();

  const pages = {
    '/': (
      <>
        <Hero data={hotelData.hero} />
        <Reviews testimonials={hotelData.reviews} />
      </>
    ),
    '/habitaciones': <Rooms rooms={hotelData.rooms} />,
    '/comodidades': <Highlights items={hotelData.highlights} />,
    '/ubicacion': <Location data={hotelData.location} />,
    '/resenas': <Reviews testimonials={hotelData.reviews} />,
    '/reservas': <Booking data={hotelData.booking} email={hotelData.contact.email} phone={hotelData.contact.phone} />,
  };

  return (
    <div className="flex min-h-screen flex-col bg-brand-50 text-brand-800">
      <Navbar current={path} />
      <main className="flex-1">{pages[path]}</main>
      <Footer contact={hotelData.contact} />
    </div>
  );
}

export default App;
