import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { 
    name: 'Destinations', 
    href: '#destinations',
    subLinks: [
      { name: 'Asia', href: '#asia' },
      { name: 'Europe', href: '#europe' },
    ]
  },
  { name: 'Tailor-made', href: '#tailor-made' },
  { name: 'Flight Services', href: '#flights' },
  { name: 'About Us', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const languages = ['English', '中文', 'Français'];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDestOpen, setIsDestOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('English');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-elegant ${
          isScrolled 
            ? 'bg-cream/95 backdrop-blur-elegant shadow-elegant py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              className="group relative"
            >
              <span className={`font-serif-en text-2xl md:text-3xl font-medium tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-brand' : 'text-cream'
              }`}>
                Eurasia
              </span>
              <span className={`font-serif-en text-2xl md:text-3xl font-light italic tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-gold' : 'text-cream/80'
              }`}>
                Tours
              </span>
              <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-500 ${
                isScrolled ? 'w-0 group-hover:w-full' : 'w-0'
              }`} />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <div 
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.subLinks && setIsDestOpen(true)}
                  onMouseLeave={() => link.subLinks && setIsDestOpen(false)}
                >
                  <a
                    href={link.href}
                    className={`group flex items-center gap-1 text-xs font-sans-en font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
                      isScrolled 
                        ? 'text-brand/80 hover:text-brand' 
                        : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    {link.name}
                    {link.subLinks && (
                      <ChevronDown 
                        className={`w-3 h-3 transition-transform duration-300 ${isDestOpen ? 'rotate-180' : ''}`} 
                      />
                    )}
                    <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      isScrolled ? 'w-0 group-hover:w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </a>

                  {/* Dropdown */}
                  {link.subLinks && isDestOpen && (
                    <div className="absolute top-full left-0 mt-4 w-48 bg-cream shadow-elegant-lg border border-border/50 overflow-hidden animate-fade-in-up">
                      <div className="px-4 py-2 bg-muted/50 text-[10px] font-sans-en font-medium uppercase tracking-[0.2em] text-warm">
                        Select Region
                      </div>
                      {link.subLinks.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-3 text-sm font-sans-en text-brand/80 hover:text-brand hover:bg-muted/30 transition-colors duration-200"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Language Selector */}
              <div 
                className="relative pl-6 border-l border-border/50"
                onMouseEnter={() => setIsLangOpen(true)}
                onMouseLeave={() => setIsLangOpen(false)}
              >
                <button
                  className={`group flex items-center gap-2 text-xs font-sans-en font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isScrolled 
                      ? 'text-brand/80 hover:text-brand' 
                      : 'text-cream/80 hover:text-cream'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  {currentLang}
                </button>

                {isLangOpen && (
                  <div className="absolute top-full right-0 mt-4 w-36 bg-cream shadow-elegant-lg border border-border/50 overflow-hidden animate-fade-in-up">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setCurrentLang(lang)}
                        className={`w-full px-4 py-3 text-left text-sm font-sans-en transition-colors duration-200 ${
                          currentLang === lang 
                            ? 'text-brand bg-gold/10' 
                            : 'text-brand/80 hover:text-brand hover:bg-muted/30'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? 'text-brand' : 'text-cream'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div 
          className="absolute inset-0 bg-brand/95 backdrop-blur-elegant"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <nav className="relative h-full flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif-en font-medium text-cream/90 hover:text-cream transition-colors duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex gap-4 mt-8">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setCurrentLang(lang)}
                className={`px-4 py-2 text-xs font-sans-en font-medium uppercase tracking-widest border transition-all duration-300 ${
                  currentLang === lang
                    ? 'border-gold bg-gold text-brand'
                    : 'border-cream/30 text-cream/70 hover:border-cream hover:text-cream'
                }`}
              >
                {lang.slice(0, 2)}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
