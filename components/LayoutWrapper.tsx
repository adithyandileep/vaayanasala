"use client";

import React from "react";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";

function AppShell({ children }: { children: React.ReactNode }) {
  const { lang, setLang } = useLanguage();
  const fontClass = lang === "ml" ? "font-malayalam" : "font-sans";

  return (
    <div className={`min-h-screen flex flex-col ${fontClass}`}>
      <TopBar lang={lang} setLang={setLang} dict={content[lang].header} />
      <Navbar lang={lang} setLang={setLang} dict={content[lang].nav} />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer dict={content[lang].footer} />
    </div>
  );
}

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AppShell>
        {children}
      </AppShell>
    </LanguageProvider>
  );
}
