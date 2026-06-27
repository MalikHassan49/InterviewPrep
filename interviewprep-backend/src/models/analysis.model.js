import mongoose, { Schema } from "mongoose";

const analysisSchema = mongoose.Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  resumeId: {
    type: Schema.Types.ObjectId,
    ref: "Resume",
    unique: true,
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
  areasToImprove: [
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