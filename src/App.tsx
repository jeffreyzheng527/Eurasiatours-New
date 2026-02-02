import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Values from './sections/Values';
import FeaturedTours from './sections/FeaturedTours';
import Brochures from './sections/Brochures';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-cream">
      {/* Grain Overlay for texture */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <Hero />
        <Values />
        <FeaturedTours />
        <Brochures />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
