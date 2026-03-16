"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import Gallery from "@/components/Gallery";

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <div className="pt-20">
      <Gallery dict={t.gallery} navTitle={t.nav.gallery} preview={false} />
    </div>
  );
}
