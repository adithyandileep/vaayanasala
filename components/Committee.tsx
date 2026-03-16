import { Users } from "lucide-react";

export default function Committee({ dict, navTitle }: { dict: any, navTitle: string }) {
  return (
    <section id="committee" className="py-24 bg-stone-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">{dict.title}</h2>
          <div className="w-20 h-1.5 bg-accent mb-8 rounded-full mx-auto"></div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dict.members.map((member: any, idx: number) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="aspect-square bg-stone-200 flex items-center justify-center relative">
                 <div className="absolute inset-0 bg-linear-to-t from-primary/80 to-transparent z-10"></div>
                 <Users size={48} className="text-stone-400" />
                 <div className="absolute bottom-4 left-4 z-20">
                   <h3 className="text-lg font-bold text-white font-serif">{member.name}</h3>
                   <p className="text-accent font-medium text-sm">{member.role}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
