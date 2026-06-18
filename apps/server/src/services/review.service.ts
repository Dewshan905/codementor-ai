import { reviewRequestSchema, reviewResponseSchema, type ReviewRequest, type ReviewResponse } from "@codementor/shared";
import { env } from "../config/env.js";
import { reviewRepository } from "../repositories/review.repository.js";
import { AppError } from "../utils/app-error.js";
import { openaiClient } from "./openai.service.js";

const reviewJsonExample: ReviewResponse = {
  qualityScore: 92,
  performanceScore: 88,
  securityScore: 90,
  readabilityScore: 94,
  bugsFound: ["Potential off-by-one error in the loop condition"],
  improvements: ["Extract repeated logic into a helper function"],
  bestPractices: ["Validate input before processing"],
  improvedCode: "// improved code example"
};

const buildPrompt = (request: ReviewRequest) => `You are CodeMentor AI, a senior code reviewer. Review the code for the selected language and return ONLY valid JSON that matches this schema: ${JSON.stringify(reviewJsonExample)}.

Rules:
- Scores must be integers from 0 to 100.
- Keep arrays concise and practical.
- improvedCode should be a fully rewritten improved version of the user's code when possible.
- Do not include markdown fences or commentary outside JSON.

Language: ${request.language}

Code:
${request.code}`;

const clampScore = (value: unknown): number => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round(value)));
};

const normalizeStrings = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
};

export const reviewService = {
  async reviewCode(input: ReviewRequest) {
    const request = reviewRequestSchema.parse(input);

    const completion = await openaiClient.chat.completions.create({
      model: env.OPENAI_MODEL,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a precise code reviewer that returns structured JSON only."
        },
        {
          role: "user",
          content: buildPrompt(request)
        }
      ]
    });

    const rawContent = completion.choices[0]?.message?.content;

    if (!rawContent) {
      throw new AppError(502, "The AI review service returned an empty response.");
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(rawContent);
    } catch {
      throw new AppError(502, "The AI review service returned invalid JSON.");
    }

    const normalized = reviewResponseSchema.parse({
      qualityScore: clampScore((parsed as Record<string, unknown>).qualityScore),
      performanceScore: clampScore((parsed as Record<string, unknown>).performanceScore),
      securityScore: clampScore((parsed as Record<string, unknown>).securityScore),
      readabilityScore: clampScore((parsed as Record<string, unknown>).readabilityScore),
      bugsFound: normalizeStrings((parsed as Record<string, unknown>).bugsFound),
      improvements: normalizeStrings((parsed as Record<string, unknown>).improvements),
      bestPractices: normalizeStrings((parsed as Record<string, unknown>).bestPractices),
      improvedCode: typeof (parsed as Record<string, unknown>).improvedCode === "string" ? (parsed as Record<string, unknown>).improvedCode : request.code
    });

    const savedReview = await reviewRepository.create({
      language: request.language,
      code: request.code,
      qualityScore: normalized.qualityScore,
      performanceScore: normalized.performanceScore,
      securityScore: normalized.securityScore,
      readabilityScore: normalized.readabilityScore,
      bugsFound: normalized.bugsFound,
      improvements: normalized.improvements,
      bestPractices: normalized.bestPractices,
      improvedCode: normalized.improvedCode,
      model: env.OPENAI_MODEL
    });

    return {
      id: savedReview.id,
      language: savedReview.language,
      code: savedReview.code,
      qualityScore: savedReview.qualityScore,
      performanceScore: savedReview.performanceScore,
      securityScore: savedReview.securityScore,
      readabilityScore: savedReview.readabilityScore,
      bugsFound: savedReview.bugsFound as string[],
      improvements: savedReview.improvements as string[],
      bestPractices: savedReview.bestPractices as string[],
      improvedCode: savedReview.improvedCode,
      model: savedReview.model,
      createdAt: savedReview.createdAt.toISOString()
    };
  },

  async listReviews(limit = 20) {
    const reviews = await reviewRepository.listRecent(limit);

    return reviews.map((review) => ({
      id: review.id,
      language: review.language,
      code: review.code,
      qualityScore: review.qualityScore,
      performanceScore: review.performanceScore,
      securityScore: review.securityScore,
      readabilityScore: review.readabilityScore,
      bugsFound: review.bugsFound as string[],
      improvements: review.improvements as string[],
      bestPractices: review.bestPractices as string[],
      improvedCode: review.improvedCode,
      model: review.model,
      createdAt: review.createdAt.toISOString()
    }));
  }
};
