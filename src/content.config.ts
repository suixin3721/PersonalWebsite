import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 内容集合一律从项目根目录的 content/ 读取，符合 CLAUDE.md 的约定。
 * 信息不足时统一写 TBD，构建后会原样展示，提醒补全。
 */

const about = defineCollection({
  loader: glob({ pattern: 'about.md', base: './content' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    tagline: z.string(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: 'skills.md', base: './content' }),
  schema: z.object({
    groups: z.array(
      z.object({
        name: z.string(),
        items: z.array(z.string()),
      }),
    ),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/experience' }),
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    start: z.string(),
    end: z.string().optional(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    order: z.number().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});

const thoughts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/thoughts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
  }),
});

export const collections = { about, skills, experience, projects, thoughts };
