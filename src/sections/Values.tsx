import { useEffect, useRef, useState } from 'react';
import { HandHeart, CalendarCheck, Shield } from 'lucide-react';

const values = [
  {
    icon: HandHeart,
    title: 'Local Experts',
    description: 'Direct access to premium resources in Paris and across Asia, ensuring authentic experiences without middleman costs.',
  },
  {
    icon: CalendarCheck,
    title: 'Guaranteed Departure',
    description: 'Flexible scheduling with guaranteed departures for most classic routes, starting from just 2 travelers.',
  },
  {
    icon: Shield,
    title: 'Worry-free Journey',
    description: 'Comprehensive service including visa assistance, insurance, and flight logistics handled by our senior team.',
  },
];

export default function Values() {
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
      { threshold: 0.2, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative z-20 -mt-24 md:-mt-32 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-cream shadow-elegant-xl rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/50">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className={`group p-8 md:p-12 text-center transition-all duration-700 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Icon */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center transition-all duration-500 group-hover:bg-gold/10 group-hover:scale-110">
                      <Icon className="w-7 h-7 text-warm transition-colors duration-500 group-hover:text-gold" strokeWidth={1.5} />
                    </div>
                    {/* Decorative ring */}
                    <div className="absolute inset-0 rounded-full border border-gold/0 transition-all duration-500 group-hover:border-gold/30 group-hover:scale-125" />
                  </div>

                  {/* Title */}
                  <h3 className="heading-sm text-brand mb-4 group-hover:text-brand-dark transition-colors duration-300">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="body-md max-w-xs mx-auto">
                    {value.description}
                  </p>

                  {/* Decorative line */}
                  <div className="mt-6 flex justify-center">
                    <div className="w-8 h-px bg-gold/30 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
