import { Image as ImageIcon } from "lucide-react";

export default function About({ dict, navTitle }: { dict: any, navTitle: string }) {
  return (
    <section id="about" className="py-24 bg-stone-50 w-full relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-4/3 rounded-2xl bg-stone-200 overflow-hidden shadow-xl relative border-4 border-white">
              <div className="absolute inset-0 bg-primary/10 flex flex-col items-center justify-center text-primary/40">
                <ImageIcon size={64} className="mb-4" />
                <span className="font-semibold">Library Building Image</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl shadow-lg -z-10 rotate-6"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-light rounded-full shadow-lg -z-10 opacity-50"></div>
          </div>
          <div className="pl-0 md:pl-10">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">{dict.title}</h2>
            <div className="w-20 h-1.5 bg-accent mb-8 rounded-full"></div>
            <p className="text-lg text-stone-600 leading-relaxed">
              {dict.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
