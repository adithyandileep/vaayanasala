"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import Committee from "@/components/Committee";
import { Users } from "lucide-react";

export default function CommitteePage() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <div className="pt-20 bg-stone-50 min-h-screen">
      <Committee dict={t.committee} navTitle={t.nav.committee} />

      {/* Sub-committee Section */}
      <section className="pb-24 bg-stone-50 w-full border-t border-stone-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-bold text-stone-700 mb-6">
              {lang === "en" ? "Executive Members" : "നിർവാഹക സമിതി"}
            </h2>
            <div className="w-16 h-1 bg-stone-300 mb-8 rounded-full mx-auto"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.committee.subMembers.map((member: any, idx: number) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-stone-100 p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
                 <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center shrink-0">
                   <Users size={24} className="text-stone-400" />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold text-stone-900 font-serif leading-tight">{member.name}</h3>
                   <p className="text-stone-500 font-medium text-sm mt-1">{member.role}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
