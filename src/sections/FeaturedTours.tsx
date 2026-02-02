import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const tours = [
  {
    id: 1,
    title: 'Fragrant Europe: Benelux Tulip Season',
    days: 10,
    price: '1,378 €',
    image: '/tour-tulips.jpg',
    description: 'Stroll through the sea of tulips in Keukenhof Gardens, explore the medieval charm of Bruges, and experience the canals of Amsterdam.',
    region: 'Western Europe',
  },
  {
    id: 2,
    title: 'Timeless Classic: In-depth Italy',
    days: 8,
    price: '1,598 €',
    image: '/tour-italy.jpg',
    description: 'From the Eternal City of Rome to the Water City of Venice, deeply explore the art halls of Florence and immerse yourself in Mediterranean romance.',
    region: 'Southern Europe',
  },
  {
    id: 3,
    title: 'European Model: France, Italy & Switzerland',
    days: 10,
    price: '1,548 €',
    image: '/tour-classic.jpg',
    description: 'Check in to three major European countries at once: Parisian fashion, Swiss mountains and lakes, and Italian art history.',
    region: 'Classic Route',
  },
];

export default function FeaturedTours() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="tours" 
      className="py-24 md:py-32 bg-cream"
    >
      <div className="section-padding">
        {/* Section Header */}
        <div 
          className={`flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <span className="label block mb-4">Our Collection</span>
            <h2 className="heading-lg text-brand">
              Featured Itineraries
            </h2>
          </div>
          <a 
            href="#all-tours" 
            className="group inline-flex items-center gap-3 text-sm font-sans-en font-medium uppercase tracking-widest text-brand/70 hover:text-brand transition-colors duration-300"
          >
            View All Tours
            <span className="w-8 h-px bg-brand/30 group-hover:w-12 group-hover:bg-gold transition-all duration-300" />
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {tours.map((tour, index) => (
            <article
              key={tour.id}
              className={`group bg-cream border border-border/50 overflow-hidden transition-all duration-700 hover:shadow-elegant-lg hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Days Badge */}
                <div className="absolute top-4 right-4 bg-cream/95 backdrop-blur-sm px-3 py-1.5 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-warm" />
                  <span className="text-xs font-sans-en font-medium uppercase tracking-wider text-brand">
                    {tour.days} Days
                  </span>
                </div>

                {/* Region Tag */}
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs font-sans-en font-medium uppercase tracking-wider text-cream/90 bg-brand/60 backdrop-blur-sm px-3 py-1">
                    {tour.region}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="heading-sm text-brand mb-3 group-hover:text-brand-dark transition-colors duration-300 line-clamp-2">
                  {tour.title}
                </h3>
                <p className="body-md mb-6 line-clamp-3">
                  {tour.description}
                </p>

                {/* Footer */}
                <div className="flex items-end justify-between pt-6 border-t border-border/50">
                  <div>
                    <span className="text-[10px] font-sans-en font-medium uppercase tracking-[0.2em] text-warm block mb-1">
                      Starting From
                    </span>
                    <span className="text-2xl font-serif-en font-medium text-gold">
                      {tour.price}
                    </span>
                  </div>
                  <a
                    href={`#tour-${tour.id}`}
                    className="group/btn flex items-center justify-center w-12 h-12 border border-border/50 text-brand/40 hover:text-cream hover:bg-brand hover:border-brand transition-all duration-300"
                  >
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
