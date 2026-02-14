import { useEffect, useRef, useState } from 'react';
import { Eye, Heart, Expand } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  likes: number;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Wayang Kulit',
    category: 'Seni Pertunjukan',
    description: 'Wayang kulit adalah seni pertunjukan tradisional Indonesia yang menggunakan boneka bayangan dari kulit kerbau. Diakui UNESCO sebagai Warisan Budaya Takbenda pada 2003.',
    image: '/hero-wayang.jpg',
    likes: 2847,
  },
  {
    id: 2,
    title: 'Batik Tradisional',
    category: 'Kerajinan',
    description: 'Batik adalah kain bergambar yang dibuat dengan teknik malam atau lilin. Setiap motif memiliki makna filosofis dan telah diakui UNESCO sejak 2009.',
    image: '/batik-art.jpg',
    likes: 3156,
  },
  {
    id: 3,
    title: 'Tari Kecak',
    category: 'Tari Tradisional',
    description: 'Tari Kecak adalah pertunjukan dramatari tari dari Bali yang menggambarkan episode Ramayana, terkenal dengan gerakan tangan dan suara "cak" yang ritmis.',
    image: '/tari-kecak.jpg',
    likes: 1923,
  },
  {
    id: 4,
    title: 'Gamelan Jawa',
    category: 'Musik Tradisional',
    description: 'Gamelan adalah ansambel musik tradisional Indonesia yang terdiri dari berbagai instrumen seperti gong, gender, dan kendang.',
    image: '/gamelan.jpg',
    likes: 2456,
  },
  {
    id: 5,
    title: 'Lukisan Ekspresionis',
    category: 'Seni Rupa',
    description: 'Gaya lukisan ekspresionis khas Indonesia yang mengutamakan ekspresi emosi dan spontanitas, dipelopori oleh maestro Affandi.',
    image: '/lukisan-affandi.jpg',
    likes: 1876,
  },
  {
    id: 6,
    title: 'Tari Saman',
    category: 'Tari Tradisional',
    description: 'Tari Saman berasal dari Aceh, dikenal sebagai "Tari Seribu Tangan" dengan gerakan tangan yang cepat dan sinkron. Diakui UNESCO pada 2011.',
    image: '/tari-saman.jpg',
    likes: 2234,
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.getAttribute('data-id') || '0');
            setVisibleItems((prev) => new Set([...prev, id]));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/30"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center">
          <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
            Koleksi Karya
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Gallery <span className="text-gradient">Seni Tradisional</span>
          </h2>
          <p className="text-amber-100/60 max-w-2xl mx-auto text-lg">
            Nikmati keindahan karya seni dan budaya Indonesia yang telah 
            menjadi warisan dunia dan kebanggaan bangsa.
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              data-id={item.id}
              className={`gallery-item group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-700 ${
                visibleItems.has(item.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedItem(item)}
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-amber-100/70 text-sm line-clamp-2 mb-4">
                    {item.description}
                  </p>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Lihat Detail
                    </Button>
                    <div className="flex items-center text-amber-100/60 text-sm">
                      <Heart className="w-4 h-4 mr-1" />
                      {item.likes.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Default Title (visible when not hovered) */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <span className="text-amber-400/80 text-sm">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-4xl bg-card border-border p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedItem?.title || 'Detail Karya'}
          </DialogTitle>
          {selectedItem && (
            <div className="grid md:grid-cols-2">
              <div className="aspect-square md:aspect-auto">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
                  {selectedItem.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {selectedItem.title}
                </h3>
                <p className="text-amber-100/70 leading-relaxed mb-6">
                  {selectedItem.description}
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center text-amber-100/60">
                    <Heart className="w-5 h-5 mr-2 text-amber-500" />
                    <span className="text-lg">{selectedItem.likes.toLocaleString()}</span>
                    <span className="ml-2 text-sm">suka</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
