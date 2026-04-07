import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureItems from './components/SignatureItems';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light font-sans selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <SignatureItems />
        <Menu />
        <Gallery />
        <Location />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
