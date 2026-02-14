import { useEffect, useRef } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const content = contentRef.current;
    if (content) {
      observer.observe(content);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToGallery = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-wayang.jpg"
          alt="Wayang Kulit Tradisional Indonesia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-amber-500/20 rounded-full animate-float opacity-30" />
      <div className="absolute bottom-32 right-20 w-24 h-24 border border-amber-500/20 rounded-full animate-float opacity-30" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-orange-500/20 rounded-full animate-float opacity-20" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto opacity-0"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-8 animate-fadeInUp stagger-1">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-sm text-amber-100/80 tracking-wider uppercase">
            Warisan Budaya Bangsa
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fadeInUp stagger-2">
          Gallery{' '}
          <span className="text-gradient">Seni & Budaya</span>
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-amber-100/90">
            Indonesia
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-amber-50/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp stagger-3">
          Jelajahi kekayaan warisan seni dan budaya Nusantara yang telah 
          diturunkan dari generasi ke generasi, dari wayang kulit hingga 
          tari tradisional yang memukau dunia.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp stagger-4">
          <Button
            onClick={scrollToGallery}
            size="lg"
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-amber-900/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-amber-900/40"
          >
            <Play className="w-5 h-5 mr-2" />
            Jelajahi Karya
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-amber-500/50 text-amber-100 hover:bg-amber-500/10 px-8 py-6 text-lg rounded-full transition-all duration-300 hover:border-amber-400"
            onClick={() => document.getElementById('budaya')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Pelajari Budaya
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fadeInUp stagger-5">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">700+</div>
            <div className="text-sm text-amber-100/60 mt-1">Bahasa Daerah</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">17K+</div>
            <div className="text-sm text-amber-100/60 mt-1">Pulau</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">300+</div>
            <div className="text-sm text-amber-100/60 mt-1">Suku Bangsa</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={scrollToGallery}
          className="flex flex-col items-center text-amber-400/60 hover:text-amber-400 transition-colors"
        >
          <span className="text-xs mb-2 tracking-wider">SCROLL</span>
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
