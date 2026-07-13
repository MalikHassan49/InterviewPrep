import { InterviewQuestion } from "../models/interviewQuestion.model.js";
import { MockInterview } from "../models/mockInterview.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateFeedback } from "./feedback.controller.js";


const startMockInterview = asyncHandler(async (req, res) => {
  console.log("Start Mock Interview");
  const userId = req.user?._id;

  const interviewQuestions = await InterviewQuestion.findOne({
    owner: userId
  });

  if (!interviewQuestions) {
    throw new ApiError(404, "Please generate questions first");
  }

  const existingInterview = await MockInterview.findOne({
    owner: userId,
    status: "in-progress"
  });

  if (existingInterview) {
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          existingInterview,
          "Existing interview resumed successfully"
        )
      )
  }

  const mockInterview = await MockInterview.create({
    owner: userId,
    questionSetId: interviewQuestions._id
  });

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        mockInterview,
        "Mock interview started successfully"
      )
    )
});

const getInterviewDetails = asyncHandler(async (req, res) => {
  console.log("Get interview details");
  const { interviewId } = req.params;

  const mockInterview = await MockInterview.findOne({
    _id: interviewId,
    owner: req.user?._id
  });

  if (!mockInterview) {
    throw new ApiError(404, "Mock Interview not found");
  }

  const questionSet = await InterviewQuestion.findById({
    _id: mockInterview.questionSetId
  });

  if (!questionSet) {
    throw new ApiError(404, "Question set not found");
  }

  const currentQuestion = questionSet.questions[mockInterview.currentQuestionIndex];

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {
          mockInterviewId: mockInterview._id,
          currentQuestionIndex: mockInterview.currentQuestionIndex,
          totalQuestions: questionSet.questions.length,
          currentQuestion,
          status: mockInterview.status,
          answers: mockInterview.answers,
          startedAt: mockInterview.startedAt
        },
        "Interview details fetched successfully"
      )
    );
});

const saveDraftAnswer = asyncHandler(async (req, res) => {
  console.log("Save Draft API HIT!");
  const { interviewId } = req.params;
  const { answer } = req.body;
  console.log("Req Body: ", req.body);
  console.log("Req params: ", req.params);

  if (!answer.trim()) {
    throw new ApiError(400, "Answer is required");
  }

  const mockInterview = await MockInterview.findOne({
    _id: interviewId,
    owner: req.user?._id
  });

  if (!mockInterview) {
    throw new ApiError(404, "Interview not found");
  }

  const questionSet = await InterviewQuestion.findOne({
    _id: mockInterview.questionSetId
  });

  if (!questionSet) {
    throw new ApiError(404, "Question set not found");
  }

  const currentQuestion = questionSet.questions[mockInterview.currentQuestionIndex];

  const existingAnswer = mockInterview.answers.find((item) => {
    return item.questionId.toString() === currentQuestion._id.toString();
  });

  console.log("Existing answer: ", existingAnswer);

  if (existingAnswer) {
    existingAnswer.answer = answer
    console.log("Existing Answer: ", existingAnswer);
  } else {
    mockInterview.answers.push({
      questionId: currentQuestion._id,
      answer
    })
  }

  await mockInterview.save();

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        mockInterview,
        "Draft save successfully"
      )
    )
});

const nextQuestion = asyncHandler(async (req, res) => {
  console.log("Next Question API HIT!");
  const { interviewId } = req.params;
  const { answer } = req.body;

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  const mockInterview = await MockInterview.findOne({
    _id: interviewId,
    owner: req.user?._id
  });

  if (!mockInterview) {
    throw new ApiError(404, "interview not found");
  }

  const questionSet = await InterviewQuestion.findById({
    _id: mockInterview.questionSetId
  });

  if (!questionSet) {
    throw new ApiError(404, "Question not found");
  }

  const currentQuestion = questionSet.questions[mockInterview.currentQuestionIndex];

  const existingAnswer = mockInterview.answers.find((item) => (
    item.questionId.toString() === currentQuestion._id.toString()
  ));

  if (existingAnswer) {
    existingAnswer.answer = answer;
  } else {
    mockInterview.answers.push({
      questionId: currentQuestion._id,
      answer
    });
  }
  await mockInterview.save();

  if (mockInterview.currentQuestionIndex >= questionSet.questions.length - 1) {
    mockInterview.status = "completed";
    await mockInterview.save();

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          {
            status: "completed"
          },
          "Interview completed successfully"
        )
      )
  } else {
    mockInterview.currentQuestionIndex++;
    await mockInterview.save();

    const nextQuestion = questionSet.questions[mockInterview.currentQuestionIndex];
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          {
            currentQuestionIndex: mockInterview.currentQuestionIndex,
            totalQuestions: questionSet.questions.length,
            currentQuestion: nextQuestion,
            status: mockInterview.status
          },
          "Moved to next question successfully"
        )
      )
  }

});

const endInterview = asyncHandler(async (req, res) => {
  console.log("Interview end successfully");
  const { interviewId } = req.params;

  const interview = await MockInterview.findOne({
    _id: interviewId,
    owner: req.user?._id
  });

  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  const questionSet = await InterviewQuestion.findById({
    _id: interview.questionSetId
  });

  interview.status = "completed";
  await interview.save();

  const feedback = await generateFeedback(
    interview?._id,
    req.user?._id
  );

  const answeredQuestions = interview.answers.length;
  const totalQuestions = questionSet.questions.length;

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {
          interview,
          answeredQuestions,
          feedback,
          totalQuestions
        },
        "interview ended successfully"
      )
    )
});

const practiceAgain = asyncHandler( async(req, res) => {
  const { interviewId } = req.params;

  const oldInterview = await MockInterview.findOne({
    _id: interviewId,
    owner: req.user?._id
  });

  if (!oldInterview) {
    throw new ApiError(404, "Interview not found");
  }

  const newInterview = await MockInterview.create({
    owner: oldInterview.owner,
    questionSetId: oldInterview.questionSetId,
    status: "in-progress",
    answers: [],
    currentQuestionIndex: 0
  });

  return res
  .status(200)
  .json(
    new ApiResponse(
      200,
      newInterview,
      "New interview created successfully"
    )
  )

});

export { startMockInterview, getInterviewDetails, saveDraftAnswer, nextQuestion, endInterview, practiceAgain }