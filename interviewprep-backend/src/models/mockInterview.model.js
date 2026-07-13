import mongoose, { Schema } from "mongoose";

const answerSchema = new Schema({
  questionId: {
    type: Schema.Types.ObjectId,
    required: true
  },
  answer: {
    type: String,
    default: ""
  }
}, {
  _id: false
});

const mockInterviewSchema = new Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  questionSetId: {
    type: Schema.Types.ObjectId,
    ref: "InterviewQuestion",
    required: true
  },
  currentQuestionIndex: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: [
      "in-progress",
      "completed"
    ],
    default: "in-progress"
  },
  answers: [answerSchema],
  startedAt: {
    type: Date,
    default: Date.now
  },
  overallScore: {
    type: Number,
    default: 0
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date
  }
}, { timestamps: true });

export const MockInterview = mongoose.model("MockInterview", mockInterviewSchema);