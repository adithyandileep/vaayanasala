"use client";

import React, { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import { Lang } from "@/lib/content";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavbarProps = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dict: any;
};

export default function Navbar({ lang, setLang, dict }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    return pathname === path 
      ? "text-accent font-bold" 
      : "text-stone-600 hover:text-accent font-medium transition-colors";
  };

  const getMobileLinkClass = (path: string) => {
    return pathname === path 
      ? "block px-3 py-3 rounded-md text-base font-bold text-accent bg-stone-50" 
      : "block px-3 py-3 rounded-md text-base font-medium text-stone-700 hover:text-primary hover:bg-stone-50";
  };

  return (
    <nav className="sticky top-0 z-40 bg-ivory/90 backdrop-blur-md border-b border-stone-200 text-primary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link href="/" className="flex items-center gap-3">
            {/* <div className="w-10 h-10 shrink-0 bg-primary text-ivory rounded-lg flex items-center justify-center shadow-md">
              <BookOpen size={24} />
            </div> */}
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-[24px] text-primary leading-none">
                {lang === "en" ? "Grameena Vayanasala" : "ഗ്രാമീണ വായനശാല"}
              </span>
              <span className="text-xs md:text-[16px] text-right font-medium text-stone-500 tracking-widest uppercase mt-0.5">
                {lang === "en" ? "Annanad" : "അന്നനാട്"}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className={getLinkClass("/about")}>{dict.about}</Link>
            <Link href="/#services" className={getLinkClass("/#services")}>{dict.services}</Link>
            <Link href="/committee" className={getLinkClass("/committee")}>{dict.committee}</Link>
            <Link href="/news" className={getLinkClass("/news")}>{dict.news}</Link>
            <Link href="/gallery" className={getLinkClass("/gallery")}>{dict.gallery}</Link>
            <Link href="/contact" className={getLinkClass("/contact")}>{dict.contact}</Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-primary hover:text-accent">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-ivory border-b border-stone-200">
          <div className="px-4 pt-2 pb-4 space-y-1 shadow-inner">
            <Link href="/#about" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/#about")}>{dict.about}</Link>
            <Link href="/#services" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/#services")}>{dict.services}</Link>
            <Link href="/committee" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/committee")}>{dict.committee}</Link>
            <Link href="/news" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/news")}>{dict.news}</Link>
            <Link href="/gallery" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/gallery")}>{dict.gallery}</Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className={getMobileLinkClass("/contact")}>{dict.contact}</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
