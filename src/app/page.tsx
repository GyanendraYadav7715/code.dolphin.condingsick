import React from 'react';
import Link from 'next/link';
import {
  Compass,
  ArrowRight,
  ShieldCheck,
  Zap,
  Network,
  Users,
  CheckCircle,
  Code,
  Layers,
  Terminal,
} from 'lucide-react';
import { getAllRoadmaps } from '@/lib/content';

export default function Home() {
  const roadmaps = getAllRoadmaps();

  // Helper to get stats for roadmap cards
  const getRoadmapStats = (id: string) => {
    switch (id) {
      case 'java-backend':
        return { topics: 21, color: 'from-amber-500/20 to-amber-600/5 hover:border-amber-500/40 text-amber-400' };
      case 'frontend':
        return { topics: 18, color: 'from-sky-500/20 to-sky-600/5 hover:border-sky-500/40 text-sky-400' };
      case 'devops':
        return { topics: 19, color: 'from-purple-500/20 to-purple-600/5 hover:border-purple-500/40 text-purple-400' };
      default:
        return { topics: 10, color: 'from-indigo-500/20 to-indigo-600/5 hover:border-indigo-500/40 text-indigo-400' };
    }
  };

  return (
    <div className="relative isolate overflow-hidden">
      {/* Background glow effects */}
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#80caff] to-[#4f46e5] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold text-indigo-400 mb-6 animate-pulse">
            <Zap className="h-3.5 w-3.5" />
            <span>Phase 1 Static MVP Live</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Learn the right things <br />
            <span className="text-indigo-400">in the right order.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Stop guessing your learning path. Explore highly structured technology roadmaps that show you <strong>why</strong> things connect, <strong>how deep</strong> to learn them, and <strong>what</strong> mistakes to avoid.
          </p>

          <div className="mt-10 flex items-center justify-center gap-6">
            <Link
              href="/roadmaps"
              className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all flex items-center gap-2 hover:scale-[1.02] cursor-pointer"
            >
              Explore Roadmaps
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#why-we-exist"
              className="text-sm font-semibold leading-6 text-white hover:text-indigo-400 transition-colors"
            >
              Learn More <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Roadmaps Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-zinc-900 bg-zinc-950/20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl flex items-center gap-2">
              <Compass className="h-6 w-6 text-indigo-400" />
              Featured Engineering Paths
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Select a track below to explore levels, toggle progress, and read detailed topic guidelines.
            </p>
          </div>
          <Link
            href="/roadmaps"
            className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 mt-4 md:mt-0 flex items-center gap-1.5"
          >
            View all paths
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmaps.map(rm => {
            const stats = getRoadmapStats(rm.id);
            return (
              <div
                key={rm.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b ${stats.color} p-6 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl`}
              >
                <div>
                  {/* Top Stats */}
                  <div className="flex items-center justify-between text-xs font-mono mb-4 text-zinc-500">
                    <span>{rm.duration}</span>
                    <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full text-zinc-400">
                      {rm.difficulty}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {rm.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {rm.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800/40 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-semibold">
                    {stats.topics} Core Topics
                  </span>
                  <Link
                    href={`/roadmaps/${rm.id}`}
                    className="inline-flex h-8 items-center justify-center rounded-lg bg-indigo-600/10 px-4 text-xs font-semibold text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                  >
                    Start Path
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Why We Exist Section */}
      <div id="why-we-exist" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-zinc-900">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-white sm:text-4xl">
            Why coding<span className="text-indigo-400">sick</span> exists
          </h2>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Most roadmaps just throw list names at you: Java &rarr; Spring &rarr; Microservices. We help you understand the architectural reasoning, prerequisites, and developer depth needed at each stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-zinc-800/60 bg-zinc-950/40 p-6 flex gap-4">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
              <Network className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-2">Relational Connections</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Understand why certain technologies require prerequisites, how databases fit into systems, and what mistakes beginners make early.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800/60 bg-zinc-950/40 p-6 flex gap-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-2">Granular Learning Depth</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We break down every technology into Beginner, Intermediate, Advanced, and Expert levels, so you know exactly how far to study before moving forward.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800/60 bg-zinc-950/40 p-6 flex gap-4">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-2">Real World engineering</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                See exactly how top-tier companies like Netflix, Uber, and Amazon utilize these tools inside their cloud architectures.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Path Progression Visual Map */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-zinc-900 bg-zinc-950/10">
        <div className="rounded-3xl border border-zinc-800 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 p-8 md:p-12 relative overflow-hidden">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              From Beginner to Product Engineer
            </h2>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
              We structure our roadmaps into 5 core career phases. Track your growth beyond syntaxes:
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex gap-3 items-center">
                <span className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 text-xs font-mono text-indigo-400 flex items-center justify-center font-bold">1</span>
                <span className="text-white font-medium">Foundation:</span>
                <span className="text-muted-foreground text-xs">Learn core programming, git, and command line.</span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 text-xs font-mono text-indigo-400 flex items-center justify-center font-bold">2</span>
                <span className="text-white font-medium">Core Development:</span>
                <span className="text-muted-foreground text-xs">Master frameworks (React, Spring Boot) and database CRUD.</span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 text-xs font-mono text-indigo-400 flex items-center justify-center font-bold">3</span>
                <span className="text-white font-medium">Production Engineering:</span>
                <span className="text-muted-foreground text-xs">Handle caching, message streams, containers (Docker), and logs.</span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 text-xs font-mono text-indigo-400 flex items-center justify-center font-bold">4</span>
                <span className="text-white font-medium">Architecture:</span>
                <span className="text-muted-foreground text-xs">Build microservices, design scalable databases, and schedule orchestration.</span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 text-xs font-mono text-indigo-400 flex items-center justify-center font-bold">5</span>
                <span className="text-white font-medium font-semibold text-indigo-400">Product Thinking:</span>
                <span className="text-muted-foreground text-xs">Engage in product metrics, feedback iteration, and business outcomes.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
