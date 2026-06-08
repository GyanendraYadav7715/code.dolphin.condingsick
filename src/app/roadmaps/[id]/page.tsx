import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { getRoadmapById, getAllRoadmaps } from '@/lib/content';
import RoadmapView from '@/components/roadmap/RoadmapView';

interface Props {
  params: {
    id: string;
  };
}

// Statically generate parameters for builds
export async function generateStaticParams() {
  const roadmaps = getAllRoadmaps();
  return roadmaps.map(rm => ({
    id: rm.id,
  }));
}

// Dynamic SEO metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const roadmap = getRoadmapById(id);
  if (!roadmap) return { title: 'Roadmap Not Found' };

  return {
    title: roadmap.title,
    description: roadmap.description,
    openGraph: {
      title: `${roadmap.title} | codingsick`,
      description: roadmap.description,
    },
  };
}

export default async function RoadmapDetailPage({ params }: Props) {
  const { id } = await params;
  const roadmap = getRoadmapById(id);

  if (!roadmap) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    'name': roadmap.title,
    'description': roadmap.description,
    'provider': {
      '@type': 'Organization',
      'name': 'codingsick',
      'sameAs': 'https://codingsick.com',
    },
    'itemListElement': roadmap.levels.flatMap(lvl => 
      lvl.topics.map((t, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'item': {
          '@type': 'Thing',
          'name': t.title,
          'url': `https://codingsick.com/roadmaps/${roadmap.id}/topic/${t.id}`
        }
      }))
    )
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Navigation breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
        <Link href="/roadmaps" className="hover:text-white transition-colors flex items-center gap-1">
          <ArrowLeft className="h-3 w-3" />
          Roadmaps
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-400 font-medium truncate">{roadmap.title}</span>
      </div>

      {/* Header and Details */}
      <div className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {roadmap.title}
        </h1>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed">
          {roadmap.description}
        </p>
        
        {/* Quick info row */}
        <div className="flex flex-wrap gap-4 mt-6 text-xs text-zinc-400 font-mono">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
            Difficulty: <span className="text-indigo-400 font-bold">{roadmap.difficulty}</span>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
            Duration: <span className="text-white font-bold">{roadmap.duration}</span>
          </div>
        </div>
      </div>

      {/* Interactive canvas / node hierarchy */}
      <RoadmapView roadmap={roadmap} />
    </div>
  );
}
