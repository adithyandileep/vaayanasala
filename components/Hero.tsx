import { MapPin, BookOpen } from "lucide-react";

export default function Hero({ dict }: { dict: any }) {
  return (
    <section className="relative bg-primary pt-24 pb-32 overflow-hidden w-full">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-maroon rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-sm">
          <MapPin size={16} className="text-accent" />
          <span className="text-sm font-medium tracking-wide uppercase">Annanad, Kerala</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight text-white drop-shadow-md leading-tight">
          {dict.title}
        </h1>
        <p className="text-lg md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          {dict.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#about" className="px-8 py-4 rounded-full bg-accent hover:bg-amber-500 text-white font-bold text-lg transition-transform transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2">
            <BookOpen size={20} />
            {dict.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
