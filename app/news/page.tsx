"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import News from "@/components/News";

export default function NewsPage() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <div className="pt-20 pb-24 bg-primary min-h-[calc(100vh-80px-300px)]">
      <News dict={t.news} navTitle={t.nav.news} preview={false} />
    </div>
  );
}
