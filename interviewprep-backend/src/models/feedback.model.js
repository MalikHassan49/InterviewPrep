import mongoose, { Schema } from "mongoose";

const feedbackSchema = mongoose.Schema({
  interview: {
    type: Schema.Types.ObjectId,
    ref: "MockInterview",
    required: true,
    unique: true
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  overallScore: {
    type: Number,
    default: 0
  },
  communication: {
    type: Number,
    default: 0
  },
  technical: {
    type: Number,
    default: 0
  },
  confidence: {
    type: Number,
    default: 0
  },
  problemSolving: {
    type: Number,
    default: 0
  },
  clarity: {
    type: Number,
    default: 0
  },
  summary: {
    type: String,
    default: ""
  },
  strengths: [
    {
      type: String
    }
  ],
  improvements: [
    {
      type: String
    }
  ],
  recommendations: [
    {
      type: String
    }
  ],
  generatedAt: {
    type: Date,
    default: Date.now
  }
}, { timeStamps: true });

export const Feedback = mongoose.model("Feedback", feedbackSchema);