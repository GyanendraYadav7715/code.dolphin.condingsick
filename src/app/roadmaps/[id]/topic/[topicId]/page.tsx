import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Globe,
  Video,
  FileText,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
  Building,
  Download,
} from 'lucide-react';
import { getTopicById, getRoadmapById, getAllRoadmaps } from '@/lib/content';
import TopicCompletionToggle from '@/components/roadmap/TopicCompletionToggle';

interface Props {
  params: {
    id: string;
    topicId: string;
  };
}

// Statically generate parameters for builds
export async function generateStaticParams() {
  const roadmaps = getAllRoadmaps();
  const params: { id: string; topicId: string }[] = [];

  for (const rm of roadmaps) {
    for (const level of rm.levels) {
      for (const topic of level.topics) {
        params.push({
          id: rm.id,
          topicId: topic.id,
        });
      }
    }
  }
  return params;
}

// Dynamic SEO metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, topicId } = await params;
  const topic = getTopicById(topicId);
  const roadmap = getRoadmapById(id);
  
  if (!topic || !roadmap) return { title: 'Topic Not Found' };

  return {
    title: `${topic.title} | ${roadmap.title} Topic`,
    description: topic.why_learn,
    openGraph: {
      title: `${topic.title} | ${roadmap.title} | codingsick`,
      description: topic.why_learn,
    },
  };
}

export default async function TopicDetailPage({ params }: Props) {
  const { id, topicId } = await params;
  const roadmap = getRoadmapById(id);
  const topic = getTopicById(topicId);

  if (!roadmap || !topic) {
    notFound();
  }

  // Get resource icon helper
  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'documentation':
        return <Globe className="h-4 w-4 text-emerald-400" />;
      case 'book':
        return <BookOpen className="h-4 w-4 text-indigo-400" />;
      case 'video':
        return <Video className="h-4 w-4 text-red-400" />;
      default:
        return <FileText className="h-4 w-4 text-sky-400" />;
    }
  };

  // Check if topic is valid in current roadmap to link to it
  const isPrereqInRoadmap = (prereqId: string) => {
    return roadmap.levels.some(level => level.topics.some(t => t.id === prereqId));
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    'headline': topic.title,
    'description': topic.why_learn,
    'dependencies': topic.prerequisites.join(', '),
    'inLanguage': 'en-US',
    'publisher': {
      '@type': 'Organization',
      'name': 'codingsick',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://codingsick.com/logo.png'
      }
    },
    'about': {
      '@type': 'Thing',
      'name': topic.category
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
        <Link href="/roadmaps" className="hover:text-white transition-colors">
          Roadmaps
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/roadmaps/${roadmap.id}`} className="hover:text-white transition-colors">
          {roadmap.title}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-400 font-medium truncate">{topic.title}</span>
      </div>

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-900 pb-6 mb-8 gap-4">
        <div>
          <span className="inline-flex items-center rounded-md bg-zinc-900 border border-zinc-800 px-2 py-1 text-xs font-medium text-indigo-400 font-mono">
            {topic.category}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-2">
            {topic.title}
          </h1>
        </div>

        {/* Actions Container */}
        <div className="flex flex-wrap items-center gap-3">
          {topic.pdfUrl && (
            <a
              href={topic.pdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/10 border border-emerald-500/20 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all rounded-lg cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download PDF Notes
            </a>
          )}
          <TopicCompletionToggle roadmapId={roadmap.id} topicId={topic.id} />
        </div>
      </div>

      {/* Grid Layout: Main Document on Left, Sidebar / Extras on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Core Documentation */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Why Learn It Section */}
          <section className="bg-indigo-950/5 border border-indigo-500/10 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-indigo-400" />
              Why Learn This?
            </h2>
            <p className="mt-3 text-sm text-zinc-300 leading-relaxed font-sans">
              {topic.why_learn}
            </p>
          </section>

          {/* Overview / Content body */}
          <article className="prose prose-invert max-w-none text-zinc-300 leading-relaxed text-sm">
            <div dangerouslySetInnerHTML={{ __html: topic.contentHtml }} />
          </article>

          {/* Depth Matrix */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">Learning Depth</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-4">
                <span className="text-xs font-bold text-emerald-400 uppercase font-mono">Beginner</span>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{topic.depth.beginner}</p>
              </div>
              <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-4">
                <span className="text-xs font-bold text-sky-400 uppercase font-mono">Intermediate</span>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{topic.depth.intermediate}</p>
              </div>
              <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-4">
                <span className="text-xs font-bold text-amber-400 uppercase font-mono">Advanced</span>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{topic.depth.advanced}</p>
              </div>
              <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-4">
                <span className="text-xs font-bold text-purple-400 uppercase font-mono">Expert</span>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{topic.depth.expert}</p>
              </div>
            </div>
          </section>

          {/* Mini Projects */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">Suggested Practice Projects</h2>
            <div className="space-y-4">
              {topic.mini_projects.map((proj, idx) => (
                <div key={idx} className="flex gap-4 rounded-xl border border-zinc-800 bg-zinc-900/10 p-5">
                  <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 font-bold font-mono text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{proj.split(':')[0]}</h3>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                      {proj.includes(':') ? proj.split(':').slice(1).join(':').trim() : proj}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column - Sidebar (Prereqs, Mistakes, Usage, Resources) */}
        <div className="space-y-6">
          {/* Prerequisites */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-5">
            <h3 className="font-bold text-sm text-white mb-3">Prerequisites</h3>
            <div className="flex flex-wrap gap-2">
              {topic.prerequisites.length === 0 || topic.prerequisites[0] === 'none' ? (
                <span className="text-xs text-zinc-500 font-mono">No prior topics required</span>
              ) : (
                topic.prerequisites.map(prereq => (
                  <React.Fragment key={prereq}>
                    {isPrereqInRoadmap(prereq) ? (
                      <Link
                        href={`/roadmaps/${roadmap.id}/topic/${prereq}`}
                        className="inline-flex items-center rounded-md bg-indigo-600/10 border border-indigo-500/20 px-2 py-1 text-xs font-semibold text-indigo-400 hover:bg-indigo-600/20 transition-all"
                      >
                        {prereq.replace('-', ' ').toUpperCase()}
                      </Link>
                    ) : (
                      <span className="inline-flex items-center rounded-md bg-zinc-900 border border-zinc-800 px-2 py-1 text-xs font-medium text-zinc-400">
                        {prereq.replace('-', ' ').toUpperCase()}
                      </span>
                    )}
                  </React.Fragment>
                ))
              )}
            </div>
          </div>

          {/* Real World Usage */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-5">
            <h3 className="font-bold text-sm text-white flex items-center gap-2 mb-3">
              <Building className="h-4 w-4 text-emerald-400" />
              Real World Usage
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-300">
              {topic.real_world_usage.map((use, idx) => (
                <li key={idx} className="flex gap-2 leading-relaxed">
                  <span className="text-emerald-400 font-bold">&bull;</span>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Mistakes */}
          <div className="rounded-xl border border-red-500/10 bg-red-500/5 p-5">
            <h3 className="font-bold text-sm text-red-400 flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              Common Mistakes
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-300">
              {topic.common_mistakes.map((mistake, idx) => (
                <li key={idx} className="flex gap-2 leading-relaxed">
                  <span className="text-red-400 font-bold">&bull;</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Resources */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-5">
            <h3 className="font-bold text-sm text-white mb-3">Curated Resources</h3>
            <div className="space-y-2">
              {topic.resources.map((res, idx) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2 rounded-lg border border-zinc-800/40 hover:border-zinc-700 bg-zinc-950/20 hover:bg-zinc-900/50 text-xs text-zinc-300 hover:text-white transition-all"
                >
                  {getResourceIcon(res.type)}
                  <span className="truncate flex-grow">{res.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
