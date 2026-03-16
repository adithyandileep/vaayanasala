"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { TreePine, BookCopy, MonitorPlay, Archive } from "lucide-react";

type Milestone = {
  year: string;
  title: string;
  desc: string;
};

type ScrollPathProps = {
  milestones: Milestone[];
};

const iconMap = [
  <TreePine key="tree" size={24} className="text-white" />,
  <BookCopy key="books" size={24} className="text-white" />,
  <MonitorPlay key="computer" size={24} className="text-white" />,
  <Archive key="archive" size={24} className="text-white" />
];

export default function ScrollPath({ milestones }: ScrollPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Smooth out the scroll animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate SVG path length drawing
  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative w-full py-24 mx-auto max-w-5xl">
      {/* SVG Path Background */}
      <div className="absolute top-0 bottom-0 left-8 md:left-1/2 md:-translate-x-1/2 w-4 md:w-8 z-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 40 1000"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Faded Background Path */}
          <path
            d="M20,0 Q50,250 20,500 T20,1000"
            stroke="currentColor"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
            className="text-stone-200"
            strokeDasharray="10 10"
          />
          {/* Animated Foreground Path */}
          <motion.path
            d="M20,0 Q50,250 20,500 T20,1000"
            stroke="currentColor"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
            className="text-accent"
            style={{ 
              pathLength,
              strokeDasharray: "1 1" 
            }}
          />
        </svg>
      </div>

      <div className="relative z-10 space-y-32">
        {milestones.map((milestone, idx) => {
          // Compute trigger points for each milestone on the path
          const startTrigger = idx * 0.25;
          const endTrigger = startTrigger + 0.1;
          
          return (
            <MilestoneNode 
              key={idx} 
              milestone={milestone} 
              icon={iconMap[idx]} 
              index={idx}
              progress={smoothProgress}
              startPoint={startTrigger}
              endPoint={endTrigger}
            />
          );
        })}
      </div>
    </div>
  );
}

function MilestoneNode({ 
  milestone, 
  icon, 
  index,
  progress,
  startPoint,
  endPoint
}: { 
  milestone: Milestone; 
  icon: React.ReactNode; 
  index: number;
  progress: import("framer-motion").MotionValue<number>;
  startPoint: number;
  endPoint: number;
}) {
  const isEven = index % 2 === 0;

  // Icon lights up when scroll reaches this milestone
  const glowOpacity = useTransform(progress, [startPoint, endPoint], [0, 1]);
  const scale = useTransform(progress, [startPoint, endPoint], [0.8, 1]);
  const bgColor = useTransform(progress, [startPoint, endPoint], ["#e7e5e4", "#d97706"]); // stone-200 to accent

  return (
    <div className={`flex flex-col md:flex-row items-center w-full group ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Content Side */}
      <div className={`w-full md:w-1/2 pl-24 pr-4 md:px-12 flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}>
        <motion.div 
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100 relative"
        >
          <span className="text-5xl font-black font-serif text-stone-100 absolute top-4 right-6 -z-10 select-none">
            {milestone.year}
          </span>
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-sm mb-4">
            {milestone.year}
          </div>
          <h3 className="text-2xl font-serif font-bold text-primary mb-3">
            {milestone.title}
          </h3>
          <p className="text-stone-600 leading-relaxed text-lg">
            {milestone.desc}
          </p>
        </motion.div>
      </div>

      {/* Floating Center Icon */}
      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
        <motion.div 
          className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-20 relative"
          style={{ backgroundColor: bgColor, scale }}
        >
          {icon}
          {/* Subtle glow layer behind the icon */}
          <motion.div 
            className="absolute inset-0 bg-accent rounded-full blur-md -z-10"
            style={{ opacity: glowOpacity }}
          />
        </motion.div>
      </div>

      {/* Empty Spacer Side */}
      <div className="hidden md:block md:w-1/2"></div>
    </div>
  );
}
