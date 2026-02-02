import { useEffect, useRef, useState } from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const brochures = [
  {
    id: 1,
    title: 'Spring Limited: Dutch Tulips',
    subtitle: 'Western Europe',
    image: '/tour-tulips.jpg',
    description: 'Experience the magical tulip season in the Netherlands, Belgium, and Luxembourg.',
    pdfUrl: '#pdf-tulips',
  },
  {
    id: 2,
    title: 'Bohemian Dream: Eastern Capitals',
    subtitle: 'Eastern Europe',
    image: '/brochure-eastern.jpg',
    description: 'Discover the enchanting cities of Prague, Vienna, Budapest, and Bratislava.',
    pdfUrl: '#pdf-eastern',
  },
  {
    id: 3,
    title: 'Passionate Iberia: Spain & Portugal',
    subtitle: 'Southern Europe',
    image: '/brochure-iberia.jpg',
    description: 'Immerse yourself in the vibrant culture and stunning landscapes of the Iberian Peninsula.',
    pdfUrl: '#pdf-iberia',
  },
];

export default function Brochures() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedBrochure, setSelectedBrochure] = useState<typeof brochures[0] | null>(null);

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
    <>
      <section 
        ref={sectionRef}
        className="py-24 md:py-32 bg-brand relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(248,247,244,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Top Border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        <div className="section-padding relative z-10">
          {/* Section Header */}
          <div 
            className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="label text-gold block mb-4">Inspiration</span>
            <h2 className="heading-lg text-cream mb-6">
              Digital Brochures
            </h2>
            <p className="body-lg text-cream/70">
              Curated travel guides for your next adventure. Browse our collection of hand-picked experiences.
            </p>
          </div>

          {/* Brochures Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {brochures.map((brochure, index) => (
              <div
                key={brochure.id}
                className={`group perspective-1000 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
              >
                <div 
                  className="relative bg-brand-dark overflow-hidden cursor-pointer transition-all duration-500 ease-elegant group-hover:shadow-elegant-xl preserve-3d"
                  onClick={() => setSelectedBrochure(brochure)}
                >
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={brochure.image}
                      alt={brochure.title}
                      className="w-full h-full object-cover transition-all duration-700 ease-elegant group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-transparent opacity-90" />
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cream/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs font-sans-en font-medium uppercase tracking-[0.2em] text-gold mb-3 block">
                      {brochure.subtitle}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif-en font-medium text-cream leading-tight mb-4">
                      {brochure.title}
                    </h3>
                    <div className="flex items-center gap-2 text-cream/70 group-hover:text-cream transition-colors duration-300">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-xs font-sans-en font-medium uppercase tracking-widest border-b border-cream/30 group-hover:border-cream pb-0.5 transition-all duration-300">
                        Read Online
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Brochure Modal */}
      <Dialog open={!!selectedBrochure} onOpenChange={() => setSelectedBrochure(null)}>
        <DialogContent className="max-w-4xl h-[80vh] bg-cream border-border/50 p-0 overflow-hidden">
          <DialogHeader className="p-6 border-b border-border/50 bg-muted/30">
            <DialogTitle className="font-serif-en text-lg text-brand">
              {selectedBrochure?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 bg-muted/50 flex items-center justify-center p-8">
            <div className="text-center">
              <BookOpen className="w-16 h-16 text-warm/50 mx-auto mb-4" />
              <p className="body-md mb-4">{selectedBrochure?.description}</p>
              <p className="text-sm text-warm">PDF viewer would load here</p>
            </div>
          </div>
          <div className="p-4 border-t border-border/50 bg-cream text-center">
            <a
              href={selectedBrochure?.pdfUrl}
              className="inline-flex items-center gap-2 text-sm font-sans-en font-medium uppercase tracking-widest text-brand hover:text-gold transition-colors duration-300"
            >
              Download PDF
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
