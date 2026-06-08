import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { Roadmap, TopicDetails, DifficultyLevel } from '../types';
import { RoadmapSchema, TopicFrontmatterSchema } from '../validation/schema';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const ROADMAPS_DIR = path.join(CONTENT_DIR, 'roadmaps');
const TOPICS_DIR = path.join(CONTENT_DIR, 'topics');

// Helper to format string IDs into human readable titles
function formatIdToTitle(id: string): string {
  return id
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// 1. Get all roadmaps
export function getAllRoadmaps(): Roadmap[] {
  if (!fs.existsSync(ROADMAPS_DIR)) return [];
  const files = fs.readdirSync(ROADMAPS_DIR);
  
  const roadmaps = files
    .filter(file => file.endsWith('.json'))
    .map(file => {
      const filePath = path.join(ROADMAPS_DIR, file);
      const rawData = fs.readFileSync(filePath, 'utf-8');
      const jsonData = JSON.parse(rawData);
      
      // Validate schema
      const result = RoadmapSchema.safeParse(jsonData);
      if (!result.success) {
        console.error(`Validation error in ${file}:`, result.error.issues);
        return jsonData as Roadmap; // Fallback
      }
      return result.data as Roadmap;
    });
    
  return roadmaps;
}

// 2. Get specific roadmap by ID
export function getRoadmapById(id: string): Roadmap | null {
  try {
    const filePath = path.join(ROADMAPS_DIR, `${id}.json`);
    if (!fs.existsSync(filePath)) return null;
    
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(rawData);
    
    const result = RoadmapSchema.safeParse(jsonData);
    if (!result.success) {
      console.error(`Validation error in ${id}.json:`, result.error.issues);
      return jsonData as Roadmap;
    }
    return result.data as Roadmap;
  } catch (error) {
    console.error(`Error loading roadmap ${id}:`, error);
    return null;
  }
}

// 3. Generate mock fallback details for a missing topic
function generateFallbackTopic(id: string): TopicDetails {
  const title = formatIdToTitle(id);
  const mockContent = `
## What is ${title}?
This is a core learning topic inside the developer roadmap. Understanding this concept is essential for mastering this stack and building production-grade software applications.

## How to Get Started
1. Review the official documentation.
2. Build small proof-of-concept projects to practice key features.
3. Understand common design patterns associated with this technology.
  `;
  
  return {
    id,
    title,
    category: "General Technology",
    why_learn: `Mastering ${title} is crucial for architectural understanding, optimizing code, and building high-performance systems.`,
    prerequisites: ["none"],
    depth: {
      beginner: "Understand syntax, core components, basic setup, and run a 'Hello World' app.",
      intermediate: "Integrate with databases, configure environment parameters, write unit tests.",
      advanced: "Performance tuning, concurrency handling, design patterns, and deployment optimization.",
      expert: "Architect global microservices, write custom extension libraries, and debug low-level memory leaks."
    },
    common_mistakes: [
      "Over-complicating setup using advanced libraries instead of standard features.",
      "Neglecting security configurations and exposing raw configurations or credentials.",
      "Not writing tests or setting up pipelines early in development."
    ],
    real_world_usage: [
      "Enterprise Backends: Powering business logic APIs.",
      "Cloud Architectures: Automating infrastructure deployments.",
      "Consumer Apps: Providing interactive user interfaces."
    ],
    mini_projects: [
      `Simple CLI Application: Create a standalone CRUD project using ${title}.`,
      `API Gateway Service: Wire a communication router using standard frameworks.`
    ],
    resources: [
      {
        type: "documentation",
        title: `Official Documentation for ${title}`,
        url: `https://www.google.com/search?q=${encodeURIComponent(title + ' documentation')}`
      },
      {
        type: "article",
        title: `Getting Started Guide for ${title}`,
        url: `https://www.google.com/search?q=${encodeURIComponent(title + ' tutorial')}`
      }
    ],
    contentHtml: marked.parse(mockContent) as string
  };
}

// 4. Get topic details by ID
export function getTopicById(id: string): TopicDetails {
  try {
    const filePath = path.join(TOPICS_DIR, `${id}.md`);
    if (!fs.existsSync(filePath)) {
      return generateFallbackTopic(id);
    }
    
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(rawContent);
    
    // Parse frontmatter
    const parsedData = TopicFrontmatterSchema.safeParse(data);
    if (!parsedData.success) {
      console.error(`Frontmatter validation failed for topic ${id}:`, parsedData.error.issues);
      // Construct fallback with partially parsed data
      return {
        id,
        title: data.title || formatIdToTitle(id),
        category: data.category || "General",
        why_learn: data.why_learn || "",
        prerequisites: data.prerequisites || [],
        depth: data.depth || { beginner: "", intermediate: "", advanced: "", expert: "" },
        common_mistakes: data.common_mistakes || [],
        real_world_usage: data.real_world_usage || [],
        mini_projects: data.mini_projects || [],
        resources: data.resources || [],
        pdfUrl: data.pdfUrl || undefined,
        contentHtml: marked.parse(content) as string
      };
    }
    
    return {
      ...parsedData.data,
      contentHtml: marked.parse(content) as string
    } as TopicDetails;
  } catch (error) {
    console.error(`Error reading topic ${id}:`, error);
    return generateFallbackTopic(id);
  }
}

// 5. Aggregate all roadmaps and topics for search indexing
export interface SearchItem {
  id: string;
  title: string;
  description: string;
  type: 'roadmap' | 'topic';
  path: string;
}

export function getSearchItems(): SearchItem[] {
  const roadmaps = getAllRoadmaps();
  const items: SearchItem[] = [];
  const processedTopics = new Set<string>();

  for (const rm of roadmaps) {
    items.push({
      id: rm.id,
      title: rm.title,
      description: rm.description,
      type: 'roadmap',
      path: `/roadmaps/${rm.id}`
    });

    for (const level of rm.levels) {
      for (const t of level.topics) {
        // Build unique identifier based on topic ID
        const uniqueKey = `${rm.id}-${t.id}`;
        if (!processedTopics.has(uniqueKey)) {
          processedTopics.add(uniqueKey);
          const details = getTopicById(t.id);
          items.push({
            id: uniqueKey,
            title: details.title,
            description: details.why_learn || details.category,
            type: 'topic',
            path: `/roadmaps/${rm.id}/topic/${t.id}`
          });
        }
      }
    }
  }

  return items;
}

