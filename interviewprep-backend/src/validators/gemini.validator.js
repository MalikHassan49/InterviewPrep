import { z } from "zod";

export const geminiAnalysisSchema = z.object({
  atsScore: z
    .number()
    .min(0)
    .max(100),

  keywordMatch: z
    .number()
    .min(0)
    .max(100),

  strengths: z
    .array(z.string())
    .default([]),

  areasToImprove: z
    .array(z.string())
    .default([]),

  missingKeywords: z
    .array(z.string())
    .default([]),

  recommendations: z
    .array(z.string())
    .default([])

});