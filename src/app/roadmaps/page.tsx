import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, BookOpen, Clock, BarChart } from 'lucide-react';
import { getAllRoadmaps } from '@/lib/content';

export const metadata = {
  title: 'Explore Developer Roadmaps',
  description: 'Choose your career path and explore interactive guides for Java Backend, Frontend, and DevOps. Understand learning order and depth.',
};

export default function RoadmapsPage() {
  const roadmaps = getAllRoadmaps();

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Intermediate':
        return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
      case 'Advanced':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default:
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
    }
  };

  const getStats = (id: string) => {
    switch (id) {
      case 'java-backend':
        return { topics: 21, color: 'hover:border-amber-500/30' };
      case 'frontend':
        return { topics: 18, color: 'hover:border-sky-500/30' };
      case 'devops':
        return { topics: 19, color: 'hover:border-purple-500/30' };
      default:
        return { topics: 10, color: 'hover:border-indigo-500/30' };
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-zinc-900 pb-8 mb-12">
        <div className="flex items-center gap-3 text-indigo-400 font-semibold text-sm tracking-wider uppercase font-mono">
          <Compass className="h-5 w-5" />
          <span>Interactive Roadmaps</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mt-2 sm:text-4xl">
          Choose Your Pathway
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
          Each pathway is structured into career levels, beginning with bare foundations and advancing to production engineering and product thinking concepts.
        </p>
      </div>

      {/* Grid of paths */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roadmaps.map(rm => {
          const stats = getStats(rm.id);
          return (
            <div
              key={rm.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/10 p-6 transition-all duration-300 ${stats.color} hover:bg-zinc-900/30`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className={`text-[10px] font-bold tracking-wider uppercase border px-2 py-0.5 rounded-full ${getDifficultyColor(rm.difficulty)}`}>
                    {rm.difficulty}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-zinc-500">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{rm.duration}</span>
                  </div>
                </div>

                <Link href={`/roadmaps/${rm.id}`}>
                  <h3 className="text-xl font-bold text-white hover:text-indigo-400 transition-colors">
                    {rm.title}
                  </h3>
                </Link>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                  {rm.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800/40 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{stats.topics} Core Topics</span>
                </div>
                <Link
                  href={`/roadmaps/${rm.id}`}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white transition-all hover:bg-indigo-500 cursor-pointer"
                >
                  Explore Roadmap
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
