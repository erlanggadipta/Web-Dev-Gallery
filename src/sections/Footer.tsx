import { Palette, Heart, Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  explore: [
    { label: 'Gallery Seni', href: '#gallery' },
    { label: 'Budaya Daerah', href: '#budaya' },
    { label: 'Maestro', href: '#maestro' },
    { label: 'Warisan UNESCO', href: '#' },
  ],
  resources: [
    { label: 'Tentang Kami', href: '#' },
    { label: 'Kontak', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
  social: [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#') && href.length > 1) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-secondary/30 to-background border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl text-white">
                Seni<span className="text-amber-400">Budaya</span>
              </span>
            </a>
            <p className="text-amber-100/60 text-sm leading-relaxed mb-6">
              Menjelajahi dan melestarikan kekayaan seni dan budaya Indonesia 
              untuk generasi mendatang.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-amber-100/60">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-amber-100/60">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>info@senibudaya.id</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-amber-100/60">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+62 21 1234 5678</span>
              </div>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Jelajahi</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-amber-100/60 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href === '#') {
                        e.preventDefault();
                      }
                    }}
                    className="text-amber-100/60 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Ikuti Kami</h4>
            <p className="text-amber-100/60 text-sm mb-6">
              Dapatkan update terbaru tentang seni dan budaya Indonesia.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {footerLinks.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-100/60 hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* UNESCO Badge */}
            <div className="mt-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div className="text-xs text-amber-400 uppercase tracking-wider mb-1">Diakui Oleh</div>
              <div className="text-white font-semibold">UNESCO</div>
              <div className="text-amber-100/60 text-xs mt-1">Warisan Budaya Takbenda</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-amber-100/50 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Gallery Seni & Budaya Indonesia. 
              All rights reserved.
            </p>
            <p className="text-amber-100/50 text-sm flex items-center gap-1">
              Dibuat dengan <Heart className="w-4 h-4 text-red-500 fill-red-500" /> untuk Indonesia
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10" />
    </footer>
  );
}
