import { useEffect, useRef, useState } from 'react';
import { MapPin, Music, Palette, Home, Users } from 'lucide-react';

interface CultureItem {
  id: number;
  title: string;
  region: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const cultureItems: CultureItem[] = [
  {
    id: 1,
    title: 'Angklung',
    region: 'Jawa Barat',
    description: 'Alat musik tradisional dari bambu yang dimainkan dengan cara digoyangkan. Diakui UNESCO sebagai Warisan Budaya Takbenda pada 2010.',
    image: '/angklung.jpg',
    icon: <Music className="w-6 h-6" />,
  },
  {
    id: 2,
    title: 'Rumah Tongkonan',
    region: 'Sulawesi Selatan',
    description: 'Rumah adat Toraja dengan atap melengkung seperti perahu dan ukiran kayu yang khas, mencerminkan kekayaan budaya dan status sosial.',
    image: '/rumah-tongkonan.jpg',
    icon: <Home className="w-6 h-6" />,
  },
  {
    id: 3,
    title: 'Tari Jaipong',
    region: 'Jawa Barat',
    description: 'Tari tradisional yang menggabungkan unsur tari Ketuk Tilu dan pencak silat, dikenal dengan gerakan yang enerjik dan dinamis.',
    image: '/tari-jaipong.jpg',
    icon: <Users className="w-6 h-6" />,
  },
  {
    id: 4,
    title: 'Garuda Wisnu Kencana',
    region: 'Bali',
    description: 'Patung monumental karya I Nyoman Nuarta yang menggambarkan Dewa Wisnu menunggangi Garuda, simbol keagungan budaya Hindu Indonesia.',
    image: '/garuda-wisnu.jpg',
    icon: <Palette className="w-6 h-6" />,
  },
];

export default function Budaya() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<number>(1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const section = sectionRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const activeCulture = cultureItems.find((item) => item.id === activeItem);

  return (
    <section
      id="budaya"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/30 to-background overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
            Keragaman Nusantara
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Keindahan <span className="text-gradient">Budaya Daerah</span>
          </h2>
          <p className="text-amber-100/60 max-w-2xl mx-auto text-lg">
            Indonesia memiliki lebih dari 300 suku bangsa dengan budaya yang unik 
            dan beragam, menciptakan tapestry keindahan yang tak tertandingi.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Featured Image */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-amber-900/20">
              {cultureItems.map((item) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    activeItem === item.id ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  }`}
                />
              ))}
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Info Badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-effect rounded-xl p-4">
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{activeCulture?.region}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{activeCulture?.title}</h3>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-amber-500/20 rounded-xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-amber-500/20 rounded-xl -z-10" />
          </div>

          {/* Right: Culture List */}
          <div className={`space-y-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {cultureItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={`group cursor-pointer p-5 rounded-xl transition-all duration-300 ${
                  activeItem === item.id
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/30'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                    activeItem === item.id
                      ? 'bg-amber-500 text-white'
                      : 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20'
                  }`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-lg font-semibold transition-colors duration-300 ${
                        activeItem === item.id ? 'text-amber-400' : 'text-white group-hover:text-amber-200'
                      }`}>
                        {item.title}
                      </h4>
                      <span className="text-xs text-amber-100/50 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.region}
                      </span>
                    </div>
                    <p className={`text-sm leading-relaxed transition-all duration-300 ${
                      activeItem === item.id
                        ? 'text-amber-100/80 max-h-20 opacity-100'
                        : 'text-amber-100/50 max-h-0 opacity-0 overflow-hidden'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { value: '1.340', label: 'Etnis/Bangsawan' },
            { value: '700+', label: 'Bahasa Daerah' },
            { value: '17.000+', label: 'Pulau' },
            { value: '12', label: 'Warisan UNESCO' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-gradient-to-b from-white/5 to-transparent border border-white/10"
            >
              <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-amber-100/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
