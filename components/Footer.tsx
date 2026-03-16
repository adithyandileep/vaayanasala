import { BookOpen } from "lucide-react";

export default function Footer({ dict }: { dict: string }) {
  return (
    <footer className="bg-stone-900 py-12 text-center text-stone-400 w-full mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <BookOpen size={36} className="text-accent mb-6" />
        <p className="font-medium text-lg mb-2 text-stone-300">{dict}</p>
        <p className="text-sm">Built with Next.js and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
