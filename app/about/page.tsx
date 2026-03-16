"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import ScrollPath from "@/components/ScrollPath";
import { ArrowDown } from "lucide-react";

export default function AboutStoryPage() {
  const { lang } = useLanguage();
  const t = content[lang].story;

  return (
    <div className="min-h-screen bg-stone-50 overflow-hidden">
      
      {/* Hero Header */}
      <div className="relative h-[60vh] bg-primary flex items-center justify-center text-center px-4 overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-light rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl opacity-50 translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-20 h-1.5 bg-accent mb-8 rounded-full"></div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 font-medium max-w-2xl text-balance">
            {t.subtitle}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50 animate-bounce">
          <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
          <ArrowDown size={20} />
        </div>
      </div>

      {/* The Scroll Path Component */}
      <ScrollPath milestones={t.milestones} />

      {/* Footer Closing Note */}
      <div className="py-24 bg-white border-t border-stone-200 text-center px-4">
        <h2 className="text-3xl font-serif font-bold text-primary mb-6">Explore Our Legacy</h2>
        <div className="flex justify-center gap-4">
          <a href="/gallery" className="px-8 py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold rounded-full transition-colors">
            {content[lang].nav.gallery}
          </a>
          <a href="/committee" className="px-8 py-3 bg-primary hover:bg-primary-light text-white font-semibold rounded-full transition-colors shadow-md">
            {content[lang].nav.committee}
          </a>
        </div>
      </div>

    </div>
  );
}
