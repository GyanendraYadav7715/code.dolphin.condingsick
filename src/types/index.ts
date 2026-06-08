export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface RoadmapTopic {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
}

export interface Level {
  id: string;
  title: string;
  order: number;
  topics: RoadmapTopic[];
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  levels: Level[];
}

export type ResourceType = 'documentation' | 'book' | 'video' | 'article';

export interface TopicResource {
  type: ResourceType;
  title: string;
  url: string;
}

export interface TopicDetails {
  id: string;
  title: string;
  category: string;
  why_learn: string;
  prerequisites: string[];
  depth: {
    beginner: string;
    intermediate: string;
    advanced: string;
    expert: string;
  };
  common_mistakes: string[];
  real_world_usage: string[];
  mini_projects: string[];
  resources: TopicResource[];
  contentHtml: string;
  pdfUrl?: string;
}
