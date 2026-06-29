import { z } from "zod";

const questionSchema = z.object({
  question: z
    .string()
    .min(5, "Question is required"),

  category: z.enum([
    "Technical",
    "Behavioral"
  ]),

  difficulty: z.enum([
    "Easy",
    "Hard",
    "Medium"
  ])
});

export const interviewQuestionsSchema =
  z.array(questionSchema)
    .length(
      10,
      "Exactly 10 questions are required"
    )