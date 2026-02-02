import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const heroImages = [
  '/hero-1.jpg',
  '/hero-2.jpg',
  '/hero-3.jpg',
  '/hero-4.jpg',
];

const heroContent = [
  {
    subtitle: 'Eurasia Tours · Since 2000',
    title: 'Timeless Journeys,',
    titleAccent: 'Boundless Horizons',
    description: 'From the historic canals of Amsterdam to the mystic temples of Kyoto. Experience the ultimate elegance of global travel.',
  },
  {
    subtitle: 'Swiss Alps Adventure',
    title: 'Mountains Meet',
    titleAccent: 'Tranquility',
    description: 'Discover the serene beauty of Alpine landscapes, where snow-capped peaks reflect in crystal-clear lakes.',
  },
  {
    subtitle: 'Tuscan Dreams',
    title: 'Where Time',
    titleAccent: 'Stands Still',
    description: 'Wander through rolling hills and ancient vineyards, immersed in the heart of Italian romance.',
  },
  {
    subtitle: 'Eastern Mystique',
    title: 'Ancient Wisdom,',
    titleAccent: 'Modern Wonder',
    description: 'Experience the harmonious blend of tradition and innovation across the landscapes of Asia.',
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide((currentIndex + 1) % heroImages.length);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentIndex - 1 + heroImages.length) % heroImages.length);
  }, [currentIndex, goToSlide]);

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentContent = heroContent[currentIndex];

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-brand">
      {/* Background Images with Ken Burns Effect */}
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-elegant ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-[20000ms] ease-linear ${
              index === currentIndex ? 'scale-110' : 'scale-100'
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand/60 via-brand/20 to-brand/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand/40 via-transparent to-brand/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center section-padding">
        <div className="max-w-5xl mx-auto text-center">
          {/* Subtitle */}
          <div 
            className={`flex items-center justify-center gap-4 mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <span className="h-px w-12 bg-cream/40" />
            <span className="text-cream/80 text-xs font-sans-en font-medium uppercase tracking-[0.3em]">
              {currentContent.subtitle}
            </span>
            <span className="h-px w-12 bg-cream/40" />
          </div>

          {/* Main Title */}
          <h1 className="mb-8">
            <span 
              className={`block heading-xl text-cream text-shadow-medium transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              {currentContent.title}
            </span>
            <span 
              className={`block heading-xl text-gold italic font-light mt-2 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              {currentContent.titleAccent}
            </span>
          </h1>

          {/* Description */}
          <p 
            className={`body-lg text-cream/80 max-w-2xl mx-auto mb-12 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '900ms' }}
          >
            {currentContent.description}
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '1100ms' }}
          >
            <a 
              href="#tours" 
              className="group btn-primary min-w-[200px]"
            >
              Explore Journeys
              <ChevronRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a 
              href="#tailor-made" 
              className="group btn-outline border-cream/30 text-cream hover:bg-cream hover:text-brand min-w-[200px]"
            >
              Tailor-made
              <ChevronRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full border border-cream/20 text-cream/60 hover:text-cream hover:border-cream/50 hover:bg-cream/10 transition-all duration-300 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full border border-cream/20 text-cream/60 hover:text-cream hover:border-cream/50 hover:bg-cream/10 transition-all duration-300 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative h-1 transition-all duration-500 ${
              index === currentIndex ? 'w-10 bg-gold' : 'w-4 bg-cream/30 hover:bg-cream/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index === currentIndex && (
              <span className="absolute inset-0 bg-cream/30 animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 right-6 md:right-12 z-20 hidden md:flex flex-col items-center gap-2 text-cream/50">
        <span className="text-[10px] font-sans-en uppercase tracking-[0.2em] rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-cream/50 to-transparent" />
      </div>
    </section>
  );
}
