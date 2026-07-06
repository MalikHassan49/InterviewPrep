import { Feedback } from "../models/feedback.model.js";
import { InterviewQuestion } from "../models/interviewQuestion.model.js";
import { MockInterview } from "../models/mockInterview.model.js";
import { generateInterviewFeedback } from "../services/gemini.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const generateFeedback = async (interviewId, ownerId) => {
  console.log("Generate Feedback API HIT!");
  const interview = await MockInterview.findById(interviewId);

  if (!interview) {
    throw new ApiError(400, "Interview not found");
  }

  const questionSet = await InterviewQuestion.findById(interview.questionSetId);

  if (!questionSet) {
    throw new ApiError(400, "Question set not found");
  }

  const interviewContent = questionSet.questions.map((question, index) => {

    const answer = interview.answers.find((item) => (
      item.questionId.toString() === question?._id.toString()
    ))
    return `
    Question:${index + 1}

    Question: ${question.question}

    Category: ${question.category}

    Difficulty: ${question.difficulty}

    Answer: ${answer?.answer || "No Answer"}
    `;
  }).join("\n")

  const feedbackData = await generateInterviewFeedback(interviewContent);

  const feedback = await Feedback.create({
    interview: interview._id,
    owner: ownerId,
    overallScore: feedbackData.overallScore,
    communication: feedbackData.communication,
    technical: feedbackData.technical,
    confidence: feedbackData.confidence,
    problemSolving: feedbackData.problemSolving,
    clarity: feedbackData.clarity,
    summary: feedbackData.summary,
    strengths: feedbackData.strengths,
    improvements: feedbackData.improvements,
    recommendations: feedbackData.recommendations
  });

  return feedback;
}

const getFeedback = asyncHandler(async (req, res) => {
  console.log("Get Feedback API HIT!");
  const { interviewId } = req.params;

  const feedback = await Feedback.findOne({
    interview: interviewId,
    owner: req.user?._id
  });

  if (!feedback) {
    throw new ApiError(404, "Feedback not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        feedback,
        "Feedback fetched successfully"
      )
    )
});

export { generateFeedback, getFeedback }