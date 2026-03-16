import { Image as ImageIcon, ArrowRight } from "lucide-react";
import Link from "next/link";

type GalleryProps = {
  dict: any;
  navTitle: string;
  preview?: boolean;
};

export default function Gallery({ dict, navTitle, preview = false }: GalleryProps) {
  // Mock image placeholders
  const allImages = Array.from({ length: 12 }, (_, i) => i + 1);
  const images = preview ? allImages.slice(0, 6) : allImages;

  return (
    <section id="gallery" className="py-24 bg-stone-50 w-full border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="mb-6 md:mb-0">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">{dict.title}</h2>
            <div className="w-20 h-1.5 bg-accent rounded-full"></div>
          </div>
          {preview && (
            <Link 
              href="/gallery" 
              className="group flex items-center gap-2 text-primary hover:text-primary-light font-medium transition-colors"
            >
              {dict.viewAll} 
              <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((img) => (
            <div key={img} className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-200 border border-stone-200 shadow-sm hover:shadow-xl transition-all">
              <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center text-primary/30 group-hover:scale-110 transition-transform duration-500">
                <ImageIcon size={48} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                 <p className="text-white font-medium font-serif transform translate-y-4 group-hover:translate-y-0 transition-transform">Event Moment #{img}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
