import { useState } from 'react';
import { MapPin, Phone, Mail, Award, Plane, Shield } from 'lucide-react';

const socialLinks = [
  { name: 'WeChat', icon: 'wechat', color: '#07C160' },
  { name: 'Facebook', icon: 'facebook', color: '#1877F2' },
  { name: 'Instagram', icon: 'instagram', color: '#E1306C' },
];

const accreditations = [
  { icon: Award, text: 'APST France Member' },
  { icon: Plane, text: 'IATA Accredited Agent' },
  { icon: Shield, text: 'RCP Insurance Coverage' },
];

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  return (
    <footer className="bg-brand-dark text-cream/70">
      {/* Main Footer */}
      <div className="section-padding py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <a href="#home" className="inline-block mb-8">
                <span className="font-serif-en text-3xl font-medium text-cream">Eurasia</span>
                <span className="font-serif-en text-3xl font-light italic text-gold"> Tours</span>
              </a>
              <p className="body-md text-cream/60 mb-8 max-w-sm">
                Since 2000, creating bespoke journeys that bridge cultures. Your trusted partner for authentic travel experiences across Europe and Asia.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <div
                    key={social.name}
                    className="relative"
                    onMouseEnter={() => setHoveredSocial(social.name)}
                    onMouseLeave={() => setHoveredSocial(null)}
                  >
                    <a
                      href={`#${social.icon}`}
                      className="w-11 h-11 rounded-full bg-cream/5 flex items-center justify-center transition-all duration-300 hover:scale-110"
                      style={{ 
                        backgroundColor: hoveredSocial === social.name ? social.color : undefined 
                      }}
                    >
                      {social.icon === 'wechat' && (
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.045c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                        </svg>
                      )}
                      {social.icon === 'facebook' && (
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      )}
                      {social.icon === 'instagram' && (
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                        </svg>
                      )}
                    </a>
                    
                    {/* QR Code Tooltip */}
                    {hoveredSocial === social.name && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-cream p-3 rounded-sm shadow-elegant-lg animate-fade-in-up">
                        <div className="w-24 h-24 bg-muted flex items-center justify-center">
                          <span className="text-[10px] text-warm text-center">QR Code</span>
                        </div>
                        <p className="text-[10px] text-brand text-center mt-2 font-sans-en">{social.name}</p>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-cream" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Accreditations */}
            <div>
              <h4 className="font-serif-en text-lg text-cream mb-6">Accreditations</h4>
              <ul className="space-y-4">
                {accreditations.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.text} className="flex items-center gap-3 text-cream/60">
                      <Icon className="w-5 h-5 text-gold/70" strokeWidth={1.5} />
                      <span className="text-sm font-sans-en">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif-en text-lg text-cream mb-6">Paris Headquarters</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-cream/60">
                  <MapPin className="w-5 h-5 text-gold/70 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <span className="text-sm font-sans-en">30 Rue Ernest Renan, 75015 Paris</span>
                </li>
                <li className="flex items-center gap-3 text-cream/60">
                  <Phone className="w-5 h-5 text-gold/70 flex-shrink-0" strokeWidth={1.5} />
                  <span className="text-sm font-sans-en">+33 (0)1 56 69 12 80</span>
                </li>
                <li className="flex items-center gap-3 text-cream/60">
                  <Mail className="w-5 h-5 text-gold/70 flex-shrink-0" strokeWidth={1.5} />
                  <span className="text-sm font-sans-en">reservation@eurasiatours.fr</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-serif-en text-lg text-cream mb-6">Stay Inspired</h4>
              <p className="body-md text-cream/60 mb-6">
                Subscribe to receive travel inspiration and exclusive offers.
              </p>
              <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-cream/5 border border-cream/10 text-cream text-sm font-sans-en placeholder:text-cream/40 focus:outline-none focus:border-gold/50 transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-gold text-brand text-sm font-sans-en font-medium uppercase tracking-widest hover:bg-gold-light transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="section-padding py-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs font-sans-en text-cream/40 tracking-wider">
              &copy; 2026 Eurasia Tours. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#privacy" className="text-xs font-sans-en text-cream/40 hover:text-cream/70 transition-colors duration-300 tracking-wider">
                Privacy Policy
              </a>
              <a href="#terms" className="text-xs font-sans-en text-cream/40 hover:text-cream/70 transition-colors duration-300 tracking-wider">
                Terms of Service
              </a>
            </div>
            
            {/* Payment Icons */}
            <div className="flex items-center gap-3 opacity-30">
              <svg className="w-8 h-5" viewBox="0 0 48 32" fill="currentColor">
                <path d="M44 0H4C1.79 0 0 1.79 0 4v24c0 2.21 1.79 4 4 4h40c2.21 0 4-1.79 4-4V4c0-2.21-1.79-4-4-4z" fill="#1A1F71"/>
                <path d="M18.24 20.4l1.6-9.6h2.56l-1.6 9.6h-2.56zm11.2-9.44c-.4-.16-.96-.32-1.76-.32-1.92 0-3.28.96-3.28 2.32 0 1.04.96 1.6 1.68 1.92.72.32 1.04.56 1.04.88 0 .48-.56.72-1.12.72-1.2 0-1.84-.32-2.4-.56l-.4-.16-.4 2.4c.48.24 1.44.4 2.4.4 2.08 0 3.44-.96 3.44-2.4 0-.8-.48-1.36-1.6-1.92-.64-.32-1.04-.56-1.04-.88 0-.32.32-.64 1.12-.64 1 0 1.68.24 2.16.4l.24.08.4-2.32-.16-.08zm6.08.16h-1.92c-.56 0-1.04.16-1.28.72l-3.6 8.32h2.72l.48-1.44h3.36l.24 1.44h2.4l-2.08-9.6-.32-.48v.04zm-2.8 6.16c.16-.4.8-2.08.8-2.08s.16-.4.32-.8l.16.72s.32 1.6.4 2.16h-1.68zm-9.68-6.16l-2.56 6.56-.24-1.28c-.48-1.52-1.92-3.2-3.52-4l2.24 8.32h2.64l3.92-9.6h-2.64z" fill="#fff"/>
              </svg>
              <svg className="w-8 h-5" viewBox="0 0 48 32" fill="currentColor">
                <path d="M44 0H4C1.79 0 0 1.79 0 4v24c0 2.21 1.79 4 4 4h40c2.21 0 4-1.79 4-4V4c0-2.21-1.79-4-4-4z" fill="#EB001B"/>
                <path d="M24 4c11.05 0 20 8.95 20 20s-8.95 20-20 20S4 35.05 4 24 12.95 4 24 4z" fill="#F79E1B"/>
                <path d="M24 4c-5.5 0-10.48 2.24-14.08 5.86l.16.16c3.44-3.44 8.2-5.58 13.44-5.58 10.48 0 19.04 8.08 19.92 18.32.02.24.08.48.08.72 0 11.05-8.95 20-20 20S3.52 35.13 3.52 24.08c0-.24.06-.48.08-.72h-.16c-.08.72-.16 1.44-.16 2.16 0 11.58 9.42 21 21 21s21-9.42 21-21S35.58 3.52 24 3.52c-.72 0-1.44.08-2.16.16V4z" fill="#FF5F00"/>
              </svg>
              <svg className="w-8 h-5" viewBox="0 0 48 32" fill="currentColor">
                <path d="M44 0H4C1.79 0 0 1.79 0 4v24c0 2.21 1.79 4 4 4h40c2.21 0 4-1.79 4-4V4c0-2.21-1.79-4-4-4z" fill="#016FD0"/>
                <path d="M24 8h10v16H24V8zm-12 0h10v16H12V8z" fill="#fff" opacity="0.3"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
