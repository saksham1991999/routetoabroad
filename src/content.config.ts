import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { LOCALES } from "./lib/i18n";

/**
 * Locales a collection entry can be written for; en is the unprefixed root.
 * Derived from LOCALES in lib/i18n.ts so a new locale only edits one file.
 */
const entryLocale = z.enum(LOCALES).default("en");

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      locale: entryLocale,
      title: z.string(),
      description: z.string(),
      category: z.enum(["education", "tourism", "trade"]),
      author: z.string(), // author id from src/data/authors.ts
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      readTime: z.number(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      image: image(),
      imageAlt: z.string(),
    }),
});

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: ({ image }) =>
    z.object({
      locale: entryLocale,
      title: z.string(),
      description: z.string(),
      pillar: z.enum(["education", "tourism", "trade"]),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      readTime: z.number(),
      tags: z.array(z.string()).default([]),
      image: image(),
      imageAlt: z.string(),
      faqs: z
        .array(z.object({ question: z.string(), answer: z.string() }))
        .optional(),
    }),
});

const universities = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/universities" }),
  schema: ({ image }) =>
    z.object({
      locale: entryLocale,
      name: z.string(),
      chineseName: z.string(),
      city: z.string(),
      citySlug: z.string(),
      type: z.enum(["comprehensive", "medical", "technical"]),
      founded: z.string(),
      nickname: z.string().optional(),
      intro: z.string(), // answer-first paragraph
      metaDescription: z.string().max(160).optional(),
      website: z.string().url().optional(),
      image: image(),
      imageAlt: z.string(),
      strengths: z.array(z.object({ title: z.string(), text: z.string() })),
      programmes: z.array(z.string()),
      costs: z.object({
        tuition: z.string(),
        dorm: z.string(),
        living: z.string(),
      }),
      facts: z.array(z.object({ label: z.string(), value: z.string() })),
      recognitions: z.array(z.string()).default([]),
      intakes: z.string().optional(),
      scholarships: z.string().optional(),
      taughtLanguages: z.array(z.string()).default([]),
      hskRequirement: z.string().optional(),
      faqs: z
        .array(z.object({ question: z.string(), answer: z.string() }))
        .default([]),
      order: z.number().default(99),
      // --- New profile-template fields (optional; English base entries carry
      // them and localized entries inherit any missing ones at render time). ---
      cityLine: z.string().optional(),
      shortlistFor: z.string().optional(),
      positioningHeading: z.string().optional(),
      rankingSignals: z.array(z.string()).optional(),
      programmeHeading: z.string().optional(),
      programmeIntro: z.string().optional(),
      programmeClusters: z.array(z.string()).optional(),
      costsHeading: z.string().optional(),
      costsIntro: z.string().optional(),
      feeItems: z.array(z.string()).optional(),
      feeNote: z.string().optional(),
      scholarshipsHeading: z.string().optional(),
      scholarshipIntro: z.string().optional(),
      scholarshipSignals: z.array(z.string()).optional(),
      intakesHeading: z.string().optional(),
      intakeIntro: z.string().optional(),
      intakeWindows: z.array(z.string()).optional(),
      cityContextHeading: z.string().optional(),
      cityContextParagraphs: z.array(z.string()).optional(),
      cityContextLinks: z.array(z.string()).optional(),
      relatedLinks: z
        .array(z.object({ href: z.string(), title: z.string(), text: z.string() }))
        .optional(),
    }),
});

const cities = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cities" }),
  schema: ({ image }) =>
    z.object({
      locale: entryLocale,
      name: z.string(),
      chineseName: z.string(),
      country: z.string(),
      intro: z.string(),
      metaDescription: z.string().max(160).optional(),
      image: image(),
      imageAlt: z.string(),
      studentMonthly: z.object({ low: z.number(), high: z.number() }), // USD/month
      touristDaily: z.object({ low: z.number(), high: z.number() }), // USD/day
      highlights: z.array(z.object({ title: z.string(), text: z.string() })),
      universities: z.array(z.string()).default([]),
      bestTime: z.string(),
      faqs: z
        .array(z.object({ question: z.string(), answer: z.string() }))
        .default([]),
      order: z.number().default(99),
      // --- New profile-template fields (optional; see note in universities). ---
      cityLine: z.string().optional(),
      summary: z.string().optional(),
      cityFitHeading: z.string().optional(),
      cityFitParagraphs: z.array(z.string()).optional(),
      costsHeading: z.string().optional(),
      costsIntro: z.string().optional(),
      costItems: z.array(z.string()).optional(),
      costNote: z.string().optional(),
      highlightsHeading: z.string().optional(),
      highlightsIntro: z.string().optional(),
      universityRoutesHeading: z.string().optional(),
      universityRoutesIntro: z.string().optional(),
      cautionsHeading: z.string().optional(),
      cautionsIntro: z.string().optional(),
      cautions: z.array(z.string()).optional(),
      relatedLinks: z
        .array(z.object({ href: z.string(), title: z.string(), text: z.string() }))
        .optional(),
    }),
});

const countries = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/countries" }),
  schema: ({ image }) =>
    z.object({
      locale: entryLocale,
      name: z.string(),
      intro: z.string(),
      image: image(),
      imageAlt: z.string(),
      stats: z.array(z.object({ label: z.string(), value: z.string() })),
      study: z.object({
        heading: z.string(),
        text: z.string(),
        points: z.array(z.object({ title: z.string(), text: z.string() })),
      }),
      travel: z.object({
        heading: z.string(),
        text: z.string(),
        points: z.array(z.object({ title: z.string(), text: z.string() })),
      }),
      faqs: z
        .array(z.object({ question: z.string(), answer: z.string() }))
        .default([]),
      order: z.number().default(99),
    }),
});

export const collections = { blog, guides, universities, cities, countries };
