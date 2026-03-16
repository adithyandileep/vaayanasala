import Link from "next/link";
import { ArrowRight } from "lucide-react";

type NewsProps = {
  dict: any;
  navTitle: string;
  preview?: boolean;
};

export default function News({ dict, navTitle, preview = false }: NewsProps) {
  // If preview is true, limit to 3 items
  const items = preview ? dict.items.slice(0, 3) : dict.items;

  return (
    <section id="news" className="py-24 bg-primary text-white w-full relative">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="mb-6 md:mb-0">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
            <h2 className="text-4xl font-serif font-bold mb-4">{dict.title}</h2>
            <div className="w-20 h-1.5 bg-accent rounded-full"></div>
          </div>
          {preview && (
            <Link 
              href="/news" 
              className="group flex items-center gap-2 text-stone-200 hover:text-white font-medium transition-colors"
            >
              {dict.viewAll} 
              <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((news: any, idx: number) => (
            <div key={idx} className="flex flex-col bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition backdrop-blur-sm h-full">
              <div className="w-20 h-20 shrink-0 bg-accent rounded-xl flex flex-col items-center justify-center text-white mb-6 shadow-inner">
                <span className="text-sm font-bold font-serif leading-none">{news.date.split(' ')[0]}</span>
                <span className="text-2xl font-black mt-1 leading-none">{news.date.split(' ')[1]}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3 font-serif text-white">{news.title}</h3>
                <p className="text-emerald-50 leading-relaxed text-sm">
                  {news.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
