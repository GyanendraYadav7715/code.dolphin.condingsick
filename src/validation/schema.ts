import { z } from 'zod';

export const DifficultyLevelSchema = z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']);

export const RoadmapTopicSchema = z.object({
  id: z.string(),
  title: z.string(),
  difficulty: DifficultyLevelSchema,
});

export const LevelSchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number(),
  topics: z.array(RoadmapTopicSchema),
});

export const RoadmapSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  duration: z.string(),
  levels: z.array(LevelSchema),
});

export const ResourceTypeSchema = z.enum(['documentation', 'book', 'video', 'article']);

export const TopicResourceSchema = z.object({
  type: ResourceTypeSchema,
  title: z.string(),
  url: z.string(),
});

export const TopicFrontmatterSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  why_learn: z.string(),
  prerequisites: z.array(z.string()),
  depth: z.object({
    beginner: z.string(),
    intermediate: z.string(),
    advanced: z.string(),
    expert: z.string(),
  }),
  common_mistakes: z.array(z.string()),
  real_world_usage: z.array(z.string()),
  mini_projects: z.array(z.string()),
  resources: z.array(TopicResourceSchema),
  pdfUrl: z.string().optional(),
});
