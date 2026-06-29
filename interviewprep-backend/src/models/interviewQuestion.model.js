import mongoose, { Schema } from "mongoose";

const questionSchema = new Schema({
  question: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ["Technical", "Behavioral"],
    required: true
  },
  difficulty: {
    type: String,
    enum: ["Easy", "Hard", "Medium"],
    required: true
  }
},
  { _id: true }
);

const interviewQuestionSchema = new Schema({
  owner: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true
  },
  analysisId: {
    type: mongoose.Types.ObjectId,
    ref: "Analysis",
    required: true
  },
  interviewQuestionVersion: {
    type: Number,
    required: true
  },
  questions: [questionSchema]
}, {
  timestamps: true
});

export const InterviewQuestion = mongoose.model("InterviewQuestion", interviewQuestionSchema);