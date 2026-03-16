"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import News from "@/components/News";
import Gallery from "@/components/Gallery";

export default function VayanasalaApp() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <>
      <Hero dict={t.hero} />
      <About dict={t.about} navTitle={t.nav.about} />
      <Services dict={t.services} navTitle={t.nav.services} />
      <News dict={t.news} navTitle={t.nav.news} preview={true} />
      <Gallery dict={t.gallery} navTitle={t.nav.gallery} preview={true} />
    </>
  );
}
