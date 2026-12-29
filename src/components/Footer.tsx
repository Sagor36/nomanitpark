import React from 'react';
import { 
  Linkedin, 
  Instagram, 
  Youtube, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowUp, 
  Facebook, 
  Globe 
} from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { agencyInfo } from '../data/agencyData';

interface FooterProps {
  onOpenContact: () => void;
}

// A social profile URL has a path (e.g. facebook.com/nomanitpark).
// Root-only placeholder URLs stay hidden until the real links are added.
const hasProfilePath = (url: string) => {
  try { return new URL(url).pathname.replace(/\//g, '').length > 0; }
  catch { return false; }
};

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#contact') {
      onOpenContact();
      return;
    }
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#020408] border-t border-white/5 pt-16 pb-12 overflow-hidden text-slate-400">
      {/* Background Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-32 bg-cyan-600/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/5">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-0 whitespace-nowrap text-xl sm:text-2xl font-bold tracking-tight text-white group"
            >
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {agencyInfo.brandName}
              </span>
              <span className="text-cyan-400">.</span>
            </a>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {agencyInfo.heroDescription}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {hasProfilePath(agencyInfo.socials.facebook) && (
              <a
                href={agencyInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/10 text-slate-300 hover:text-cyan-400 flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              )}

              {hasProfilePath(agencyInfo.socials.linkedin) && (
              <a
                href={agencyInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/10 text-slate-300 hover:text-cyan-400 flex items-center justify-center transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              )}

              {hasProfilePath(agencyInfo.socials.instagram) && (
              <a
                href={agencyInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 text-slate-300 hover:text-purple-400 flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              )}

              {hasProfilePath(agencyInfo.socials.youtube) && (
              <a
                href={agencyInfo.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-rose-500/50 hover:bg-white/10 text-slate-300 hover:text-rose-400 flex items-center justify-center transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              )}

              <a
                href={agencyInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-white/10 text-slate-300 hover:text-emerald-400 flex items-center justify-center transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((name) => {
                const href = `#${name.toLowerCase()}`;
                return (
                  <li key={name}>
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      className="hover:text-cyan-400 transition-colors"
                    >
                      {name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 4: Top Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-cyan-400 transition-colors">
                  YouTube SEO Optimization
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-cyan-400 transition-colors">
                  Channel Growth Strategy
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-cyan-400 transition-colors">
                  Google & Meta Ads
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-cyan-400 transition-colors">
                  YouTube Monetization
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-cyan-400 transition-colors">
                  Targeted Video Promotion
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Inquiries */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${agencyInfo.email}`} className="hover:text-cyan-400 transition-colors truncate">
                  {agencyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span>{agencyInfo.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Worldwide Delivery</span>
              </li>
            </ul>

            <div className="mt-5">
              <button
                onClick={onOpenContact}
                className="w-full py-2.5 px-4 rounded-xl border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 text-xs font-semibold shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all text-center cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Noman IT Park. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <span>Digital Marketing • YouTube Growth • Paid Ads</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 transition-all flex items-center gap-1.5 cursor-pointer"
              aria-label="Scroll to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
