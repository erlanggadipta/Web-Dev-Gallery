import { useEffect, useRef, useState } from 'react';
import { Award, Calendar, Palette, Quote } from 'lucide-react';

interface Maestro {
  id: number;
  name: string;
  years: string;
  title: string;
  description: string;
  achievements: string[];
  quote: string;
  color: string;
}

const maestros: Maestro[] = [
  {
    id: 1,
    name: 'Affandi Koesoema',
    years: '1907 - 1990',
    title: 'Maestro Ekspresionis Indonesia',
    description: 'Pelukis ekspresionis terbesar Indonesia yang dikenal dengan gaya melukis unik menggunakan tangan langsung ke kanvas. Karyanya telah dipamerkan di berbagai negara dan diabadikan di Museum Affandi Yogyakarta.',
    achievements: [
      'Lebih dari 2.000 karya lukisan',
      'Pameran di Inggris, Amerika, dan Eropa',
      'Penghargaan dari pemerintah Belanda',
      'Museum Affandi di Yogyakarta',
    ],
    quote: 'Seni adalah ungkapan jiwa yang tidak bisa dibatasi oleh aturan.',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 2,
    name: 'Raden Saleh',
    years: '1811 - 1880',
    title: 'Pelukis Modern Pertama Indonesia',
    description: 'Pelukis pertama Indonesia yang mendapat pengakuan internasional di abad ke-19. Belajar seni lukis di Eropa dan menjadi pelukis istana Raja Belanda dengan gaya romantisme.',
    achievements: [
      'Pelukis istana Raja Belanda',
      'Karya dikoleksi Ratu Elizabeth II',
      'Pameran di museum-museum Eropa',
      'Lukisan "Penangkapan Pangeran Diponegoro"',
    ],
    quote: 'Melalui kuas, kita mengisytiharkan kebanggaan menjadi bangsa Indonesia.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 3,
    name: 'I Nyoman Nuarta',
    years: '1951 - Sekarang',
    title: 'Pematung Kontemporer',
    description: 'Seniman patung kontemporer terkemuka Indonesia, pencipta monumen Garuda Wisnu Kencana di Bali. Karyanya menggabungkan filosofi budaya Nusantara dengan teknik modern.',
    achievements: [
      'Pencipta Garuda Wisnu Kencana',
      'NuArt Sculpture Park Bandung',
      'Patung di berbagai kota besar',
      'Penghargaan seni internasional',
    ],
    quote: 'Patung adalah bahasa visual yang menceritakan identitas bangsa.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 4,
    name: 'S. Sudjojono',
    years: '1913 - 1986',
    title: 'Bapak Seni Lukis Modern',
    description: 'Dikenal sebagai Bapak Seni Lukis Modern Indonesia, pendiri Persagi (Persatuan Ahli Gambar Indonesia). Gaya realisme-nya menggambarkan kehidupan rakyat Indonesia dengan jujur.',
    achievements: [
      'Pendiri Persagi',
      'Pionir seni lukis modern Indonesia',
      'Rekor penjualan lukisan tertinggi',
      'Karya "The Ruins and The Piano"',
    ],
    quote: 'Seni harus menjadi cerminan kehidupan nyata, bukan khayalan semata.',
    color: 'from-blue-500 to-indigo-500',
  },
];

export default function Maestro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeMaestro, setActiveMaestro] = useState<number>(1);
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

  const activeArtist = maestros.find((m) => m.id === activeMaestro);

  return (
    <section
      id="maestro"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/30 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-amber-500/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
            Tokoh Inspiratif
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Maestro <span className="text-gradient">Seni Indonesia</span>
          </h2>
          <p className="text-amber-100/60 max-w-2xl mx-auto text-lg">
            Para seniman legendaris yang telah mengangkat nama Indonesia 
            di kancah seni dunia melalui karya-karya masterpiece mereka.
          </p>
        </div>

        {/* Maestro Selector */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {maestros.map((maestro) => (
            <button
              key={maestro.id}
              onClick={() => setActiveMaestro(maestro.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeMaestro === maestro.id
                  ? `bg-gradient-to-r ${maestro.color} text-white shadow-lg shadow-amber-900/30`
                  : 'bg-white/5 text-amber-100/70 hover:bg-white/10 hover:text-amber-100 border border-white/10'
              }`}
            >
              {maestro.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Maestro Detail Card */}
        <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {activeArtist && (
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
              {/* Gradient Accent */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${activeArtist.color}`} />
              
              <div className="grid lg:grid-cols-3 gap-8 p-8 lg:p-12">
                {/* Left: Profile Info */}
                <div className="lg:col-span-1">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${activeArtist.color} bg-opacity-20 text-white text-xs font-medium mb-4`}>
                    <Palette className="w-3 h-3" />
                    {activeArtist.title}
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-2">{activeArtist.name}</h3>
                  
                  <div className="flex items-center gap-2 text-amber-100/60 text-sm mb-6">
                    <Calendar className="w-4 h-4" />
                    {activeArtist.years}
                  </div>

                  <p className="text-amber-100/70 leading-relaxed mb-8">
                    {activeArtist.description}
                  </p>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Pencapaian
                    </h4>
                    <ul className="space-y-2">
                      {activeArtist.achievements.map((achievement, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-amber-100/60"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${activeArtist.color} mt-2 flex-shrink-0`} />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center: Portrait Placeholder */}
                <div className="lg:col-span-1 flex items-center justify-center">
                  <div className={`relative w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br ${activeArtist.color} p-1`}>
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-secondary to-background flex items-center justify-center overflow-hidden">
                      <div className="text-center">
                        <Palette className={`w-16 h-16 mx-auto mb-2 text-gradient bg-gradient-to-r ${activeArtist.color} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text' }} />
                        <span className="text-amber-100/40 text-sm">{activeArtist.name.split(' ')[0]}</span>
                      </div>
                    </div>
                    
                    {/* Orbiting Elements */}
                    <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                      <div className={`absolute -top-2 left-1/2 w-4 h-4 rounded-full bg-gradient-to-r ${activeArtist.color}`} />
                    </div>
                  </div>
                </div>

                {/* Right: Quote */}
                <div className="lg:col-span-1 flex flex-col justify-center">
                  <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10">
                    <Quote className="absolute -top-3 -left-3 w-8 h-8 text-amber-500/30" />
                    <blockquote className="text-lg text-amber-100/80 italic leading-relaxed mb-4">
                      "{activeArtist.quote}"
                    </blockquote>
                    <cite className="text-sm text-amber-400 not-italic">
                      — {activeArtist.name}
                    </cite>
                  </div>

                  {/* Legacy Note */}
                  <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <p className="text-sm text-amber-100/70">
                      Warisan seni {activeArtist.name.split(' ')[0]} terus menginspirasi 
                      generasi seniman Indonesia hingga kini.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Note */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-amber-100/50 text-sm">
            "Seni adalah jendela jiwa sebuah bangsa, melalui karya mereka kita mengenal identitas kita sendiri."
          </p>
        </div>
      </div>
    </section>
  );
}
