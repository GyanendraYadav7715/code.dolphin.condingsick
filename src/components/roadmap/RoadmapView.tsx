'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, HelpCircle, ArrowDown, Sparkles } from 'lucide-react';
import { Roadmap, Level, RoadmapTopic } from '@/types';
import LevelOneCustomFlow from './LevelOneCustomFlow';

interface RoadmapViewProps {
  roadmap: Roadmap;
}

export default function RoadmapView({ roadmap }: RoadmapViewProps) {
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    const key = `progress:${roadmap.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setCompletedTopics(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse progress storage', e);
      }
    }
    setIsLoaded(true);
  }, [roadmap.id]);

  // Toggle completion state
  const toggleTopic = (topicId: string) => {
    const nextCompleted = completedTopics.includes(topicId)
      ? completedTopics.filter(id => id !== topicId)
      : [...completedTopics, topicId];

    setCompletedTopics(nextCompleted);
    localStorage.setItem(`progress:${roadmap.id}`, JSON.stringify(nextCompleted));
  };

  // Reset all progress
  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all learning progress for this roadmap?')) {
      setCompletedTopics([]);
      localStorage.removeItem(`progress:${roadmap.id}`);
    }
  };

  // Get total count of topics
  const allTopicIds = roadmap.levels.flatMap(level => level.topics.map(t => t.id));
  const totalTopics = allTopicIds.length;
  const completedCount = allTopicIds.filter(id => completedTopics.includes(id)).length;
  const progressPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  // Helper for difficulty badges styling
  const getDifficultyStyles = (diff: string) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Intermediate':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
      case 'Advanced':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Expert':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  return (
    <div className="w-full">
      {/* Progress Card */}
      <div className="mb-12 rounded-2xl border border-border bg-zinc-900/40 p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              Your Path Journey
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Click checkboxes on nodes to mark topics as completed.
            </p>
          </div>
          {isLoaded && completedCount > 0 && (
            <button
              onClick={resetProgress}
              className="text-xs font-medium text-red-400 hover:text-red-300 transition-colors border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg bg-red-500/5 cursor-pointer"
            >
              Reset Progress
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-indigo-400">
              {completedCount} of {totalTopics} Topics Complete
            </span>
            <span className="text-white">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 transition-all duration-500 ease-out"
              style={{ width: `${isLoaded ? progressPercent : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Levels list */}
      <div className="flex flex-col items-center">
        {roadmap.levels.map((level, levelIdx) => (
          <React.Fragment key={level.id}>
            {/* Level Group container */}
            <div className="w-full max-w-4xl rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-6 md:p-8 relative">
              {/* Level Heading */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold tracking-wider text-indigo-400 uppercase font-mono">
                    LEVEL {level.order}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{level.title}</h3>
                </div>
              </div>

              {/* Grid of Topics inside Level */}
              {/* Custom interactive flow for Level 1 of Java Backend Roadmap */}
              {roadmap.id === 'java-backend' && level.id === 'lvl-1' ? (
                <LevelOneCustomFlow
                  roadmapId={roadmap.id}
                  completedTopics={completedTopics}
                  toggleTopic={toggleTopic}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {level.topics.map(topic => {
                    const isCompleted = isLoaded && completedTopics.includes(topic.id);
                    return (
                      <div
                        key={topic.id}
                        className={`group relative flex flex-col justify-between rounded-xl border p-4.5 transition-all duration-300 ${
                          isCompleted
                            ? 'border-indigo-500/50 bg-indigo-950/10 shadow-lg shadow-indigo-500/5'
                            : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <Link
                            href={`/roadmaps/${roadmap.id}/topic/${topic.id}`}
                            className="font-semibold text-sm leading-tight text-white hover:text-indigo-400 transition-colors flex-grow"
                          >
                            {topic.title}
                          </Link>
                          
                          {/* Checkbox trigger */}
                          <button
                            onClick={() => toggleTopic(topic.id)}
                            className="text-muted-foreground hover:text-indigo-400 transition-colors p-0.5 rounded cursor-pointer flex-shrink-0"
                            title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-indigo-500 fill-indigo-500/10" />
                            ) : (
                              <Circle className="h-5 w-5 text-zinc-600 hover:text-zinc-400" />
                            )}
                          </button>
                        </div>

                        {/* Card Footer badges */}
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-zinc-800/30">
                          <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full uppercase ${getDifficultyStyles(topic.difficulty)}`}>
                            {topic.difficulty}
                          </span>
                          
                          <Link
                            href={`/roadmaps/${roadmap.id}/topic/${topic.id}`}
                            className="text-[11px] font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-all"
                          >
                            Details &rarr;
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Visual connector to next level */}
            {levelIdx < roadmap.levels.length - 1 && (
              <div className="flex flex-col items-center my-6">
                <div className="h-10 w-0.5 border-l-2 border-dashed border-zinc-800" />
                <div className="p-1.5 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-600">
                  <ArrowDown className="h-4 w-4 animate-bounce" />
                </div>
                <div className="h-10 w-0.5 border-l-2 border-dashed border-zinc-800" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
