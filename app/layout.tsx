import type { Metadata } from "next";
import { Inter, Lora, Manjari } from "next/font/google";
import "./globals.css";

// Layout wrapper to inject the client-side provider and UI shell
import { LayoutWrapper } from "@/components/LayoutWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const manjari = Manjari({ 
  weight: ["400", "700"], 
  subsets: ["malayalam"], 
  variable: "--font-manjari" 
});

export const metadata: Metadata = {
  title: "Annanad Grameena Vayanasala",
  description: "Rural library and cultural community center in Annanad, Chalakudy, Kerala.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${lora.variable} ${manjari.variable} font-sans bg-stone-50 text-stone-900 antialiased`}
      >
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
