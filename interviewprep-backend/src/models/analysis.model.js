import mongoose, { Schema } from "mongoose";

const analysisSchema = mongoose.Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },
  resume: {
    type: Schema.Types.ObjectId,
    ref: "Resume",
    required: true
  },
  atsScore: {
    type: Number,
    required: true
  },
  KeywordMatchPercentage: {
    type: Number,
    required: true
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
  missingKeywords: [
    {
      type: String
    }
  ],
  recommendations: [
    {
      type: String
    }
  ],
  analysisVersion: {
    type: Number,
    default: 1
  },
  analyzedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export const Analysis = mongoose.model("Analysis", analysisSchema);