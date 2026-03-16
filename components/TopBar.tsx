import React from "react";
import { Facebook, Linkedin, Megaphone } from "lucide-react";
import { Lang } from "@/lib/content";

type TopBarProps = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dict: any;
};

export default function TopBar({ lang, setLang, dict }: TopBarProps) {
  return (
    <div className="bg-primary-light text-white text-sm py-2 px-4 sm:px-6 lg:px-8 border-b border-primary relative z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        
        {/* News Ticker */}
        <div className="flex-1 flex items-center overflow-hidden w-full">
          <Megaphone size={18} className="text-accent shrink-0 mr-1" />
          <div className="relative flex mt-1 overflow-x-hidden w-full">
            <div className="animate-marquee whitespace-nowrap font-medium tracking-wide">
              {dict.ticker}
            </div>
            {/* Second copy for seamless looping */}
            <div className="absolute top-0 animate-marquee2 whitespace-nowrap font-medium tracking-wide">
              {dict.ticker}
            </div>
          </div>
        </div>

        {/* Controls (Socials & Language Toggle) */}
        <div className="flex items-center gap-6 shrink-0 mt-2 md:mt-0">
          <div className="flex items-center gap-4 border-r border-white/20 pr-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            {/* <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a> */}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "ml" : "en")}
              className="relative w-12 h-6 rounded-full bg-primary-light/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4),0_1px_1px_rgba(255,255,255,0.1)] flex items-center p-0.5 cursor-pointer outline-none hover:shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)] transition-all border border-black/20 group"
              aria-label="Toggle Language"
              title="Switch Language"
            >
              {/* Background labels */}
              <div className="w-full flex justify-between px-1.5 text-[10px] font-black pointer-events-none select-none">
                <span className={`transition-opacity duration-300 mt-1.25 text-[12px] ${lang === "en" ? "opacity-0" : "text-white/40"}`}>E</span>
                <span className={`transition-opacity duration-300 mt-0.75 text-[12px] ${lang === "ml" ? "opacity-0" : "text-white/50"}`}>മ</span>
              </div>
              
              {/* 3D Puck */}
              <div 
                className={`absolute left-0.5 w-5 h-5 bg-linear-to-b from-stone-50 to-stone-300 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.4),inset_0_-2px_2px_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.9)] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-95 ${
                  lang === "en" ? "translate-x-0" : "translate-x-6"
                }`}
              >
                <span className={`font-black select-none leading-none ${lang === "en" ? "text-primary mt-px text-[13px]" : "text-accent text-[16px] mt-0.5"}`}>
                  {lang === "en" ? "E" : "മ"}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
