import { z } from "zod";

export const supportedLanguages = [
  "javascript",
  "typescript",
  "python",
  "java",
  "csharp",
  "go",
  "rust",
  "php",
  "ruby",
  "cpp",
  "sql",
  "other"
] as const;

export const reviewRequestSchema = z.object({
  code: z.string().min(1).max(50000),
  language: z.enum(supportedLanguages)
});

export const scoreSchema = z.number().int().min(0).max(100);

export const reviewResponseSchema = z.object({
  qualityScore: scoreSchema,
  performanceScore: scoreSchema,
  securityScore: scoreSchema,
  readabilityScore: scoreSchema,
  bugsFound: z.array(z.string()),
  improvements: z.array(z.string()),
  bestPractices: z.array(z.string()),
  improvedCode: z.string().min(1)
});

export const reviewRecordSchema = reviewResponseSchema.extend({
  id: z.string(),
  language: z.enum(supportedLanguages),
  code: z.string(),
  model: z.string(),
  createdAt: z.string()
});

export type SupportedLanguage = (typeof supportedLanguages)[number];
export type ReviewRequest = z.infer<typeof reviewRequestSchema>;
export type ReviewResponse = z.infer<typeof reviewResponseSchema>;
export type ReviewRecord = z.infer<typeof reviewRecordSchema>;
