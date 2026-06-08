'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle } from 'lucide-react';
import { RoadmapTopic } from '@/types';

interface LevelOneCustomFlowProps {
  roadmapId: string;
  completedTopics: string[];
  toggleTopic: (topicId: string) => void;
}

export default function LevelOneCustomFlow({
  roadmapId,
  completedTopics,
  toggleTopic,
}: LevelOneCustomFlowProps) {
  // Helpers to check completion
  const isCompleted = (id: string) => completedTopics.includes(id);

  // Custom Topic Node component
  const TopicNode = ({
    id,
    title,
    isSpecial = false,
  }: {
    id: string;
    title: string;
    isSpecial?: boolean; // Monolithic Architecture tag style
  }) => {
    const completed = isCompleted(id);
    
    // Style variables depending on state and type
    let borderStyle = 'border-amber-800/80 hover:border-amber-700';
    let bgStyle = 'bg-[#18120e]/60';
    let textStyle = 'text-[#e2d4c9]';
    let patternColor = 'rgba(180, 83, 9, 0.08)';

    if (isSpecial) {
      borderStyle = 'border-emerald-800/80 hover:border-emerald-700';
      bgStyle = 'bg-[#0f1914]/60';
      textStyle = 'text-[#d1ebd6]';
      patternColor = 'rgba(16, 185, 129, 0.08)';
    }

    if (completed) {
      borderStyle = 'border-emerald-500 shadow-lg shadow-emerald-500/10';
      bgStyle = 'bg-emerald-950/25';
      textStyle = 'text-emerald-300';
      patternColor = 'rgba(16, 185, 129, 0.15)';
    }

    return (
      <div
        className={`relative flex flex-col justify-between items-center text-center p-4 rounded-xl border-2 w-44 h-20 md:w-56 md:h-24 transition-all duration-300 transform hover:scale-[1.02] ${borderStyle} ${bgStyle} select-none`}
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${patternColor} 0px, ${patternColor} 4px, transparent 4px, transparent 8px)`,
        }}
      >
        {/* Toggle Checkbox */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleTopic(id);
          }}
          className="absolute top-1.5 right-1.5 p-0.5 rounded text-zinc-500 hover:text-emerald-400 transition-colors cursor-pointer"
          title={completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {completed ? (
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 fill-emerald-500/10" />
          ) : (
            <Circle className="h-4.5 w-4.5 text-zinc-700 hover:text-zinc-500" />
          )}
        </button>

        {/* Content Link */}
        <Link
          href={`/roadmaps/${roadmapId}/topic/${id}`}
          className="flex items-center justify-center w-full h-full"
        >
          <span className={`font-handwritten text-base md:text-lg font-medium leading-snug ${textStyle} hover:underline decoration-1`}>
            {title}
          </span>
        </Link>
      </div>
    );
  };

  // Connection elements
  const DoubleConnector = () => (
    <div className="h-2 w-8 md:w-16 border-y-2 border-zinc-700/80 flex-shrink-0 self-center opacity-70" />
  );

  const DownArrow = () => (
    <svg
      width="24"
      height="36"
      viewBox="0 0 24 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-zinc-700 opacity-80 my-0.5 flex-shrink-0"
    >
      <path d="M12 4v28M5 25l7 7 7-7" />
    </svg>
  );

  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. Header Pills Row */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6 select-none">
        <div
          className="px-4 py-2 border-2 border-indigo-500/40 rounded-xl bg-indigo-950/20 font-handwritten text-white text-sm md:text-base font-bold shadow-inner"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(99, 102, 241, 0.05) 0px, rgba(99, 102, 241, 0.05) 4px, transparent 4px, transparent 8px)',
          }}
        >
          LEVEL 1
        </div>
        <div
          className="px-4 py-2 border-2 border-zinc-700/60 rounded-xl bg-zinc-900/40 font-handwritten text-zinc-300 text-sm md:text-base"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.02) 0px, rgba(255, 255, 255, 0.02) 4px, transparent 4px, transparent 8px)',
          }}
        >
          #3 Months
        </div>
        <div
          className="px-4 py-2 border-2 border-zinc-700/60 rounded-xl bg-zinc-900/40 font-handwritten text-zinc-300 text-sm md:text-base"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.02) 0px, rgba(255, 255, 255, 0.02) 4px, transparent 4px, transparent 8px)',
          }}
        >
          Build Online Profile
        </div>
        <div
          className="px-4 py-2 border-2 border-zinc-700/60 rounded-xl bg-zinc-900/40 font-handwritten text-zinc-300 text-sm md:text-base"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.02) 0px, rgba(255, 255, 255, 0.02) 4px, transparent 4px, transparent 8px)',
          }}
        >
          Learn and Explore
        </div>
        <div className="h-9 w-9 rounded-full border-2 border-emerald-500/80 bg-emerald-950/20 text-emerald-400 font-handwritten flex items-center justify-center font-bold text-sm md:text-base">
          3
        </div>
      </div>

      {/* 2. Main Diagram Container */}
      <div className="w-full max-w-4xl border-2 border-dashed border-zinc-800 rounded-3xl p-6 md:p-8 bg-[#09090b]/40 backdrop-blur-sm relative overflow-hidden">
        
        {/* Desktop Sketch Layout */}
        <div className="hidden md:flex flex-col items-center w-full min-h-[560px] py-4 relative">
          
          {/* Top-Left Special Tag: Monolithic Architecture */}
          <div className="absolute top-0 left-0">
            <TopicNode id="monolithic-architecture" title="Monolithic Architecture" isSpecial={true} />
          </div>

          {/* Flow Column */}
          <div className="flex flex-col items-center mt-20 lg:mt-12">
            
            {/* Row 1: Backend Developer */}
            <div className="mb-2">
              <TopicNode id="backend-developer" title="Backend Developer" />
            </div>

            <DownArrow />

            {/* Row 2: DSA & Networking = Java = Development & Tools */}
            <div className="flex items-center justify-center my-2">
              <TopicNode id="dsa-networking" title="DSA & Networking" />
              <DoubleConnector />
              <TopicNode id="java" title="Java" />
              <DoubleConnector />
              <TopicNode id="development-tools" title="Development & Tools" />
            </div>

            <DownArrow />

            {/* Row 3: Database = Spring Boot = LLD */}
            <div className="flex items-center justify-center my-2">
              <TopicNode id="database" title="Database" />
              <DoubleConnector />
              <TopicNode id="spring-boot" title="Spring Boot" />
              <DoubleConnector />
              <TopicNode id="lld" title="LLD" />
            </div>

            <DownArrow />

            {/* Row 4: Cloud & Deployment */}
            <div className="mt-2">
              <TopicNode id="cloud-deployment" title="Cloud & Depolyment" />
            </div>
            
          </div>
        </div>

        {/* Mobile Layout (Vertical Stack for responsiveness) */}
        <div className="flex md:hidden flex-col items-center gap-2 w-full py-2">
          
          <span className="text-zinc-500 font-handwritten text-xs mb-4">
            - Level 1 Journey (Monolithic to Cloud) -
          </span>

          <TopicNode id="monolithic-architecture" title="Monolithic Architecture" isSpecial={true} />
          <DownArrow />
          
          <TopicNode id="backend-developer" title="Backend Developer" />
          <DownArrow />
          
          <TopicNode id="dsa-networking" title="DSA & Networking" />
          <DownArrow />
          
          <TopicNode id="java" title="Java" />
          <DownArrow />
          
          <TopicNode id="development-tools" title="Development & Tools" />
          <DownArrow />
          
          <TopicNode id="database" title="Database" />
          <DownArrow />
          
          <TopicNode id="spring-boot" title="Spring Boot" />
          <DownArrow />
          
          <TopicNode id="lld" title="LLD" />
          <DownArrow />
          
          <TopicNode id="cloud-deployment" title="Cloud & Depolyment" />
        </div>

      </div>
    </div>
  );
}
