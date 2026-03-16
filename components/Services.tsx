export default function Services({ dict, navTitle }: { dict: any, navTitle: string }) {
  return (
    <section id="services" className="py-24 bg-white w-full border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">{dict.title}</h2>
          <div className="w-20 h-1.5 bg-accent mb-8 rounded-full mx-auto"></div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dict.items.map((srv: any, idx: number) => {
            const Icon = srv.icon;
            return (
              <div key={idx} className="bg-stone-50 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-stone-100 group">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3 font-serif">{srv.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {srv.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
