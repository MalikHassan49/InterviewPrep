import mongoose, { Schema } from "mongoose";

const profileSchema = new Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },
  firstName: {
    type: String
  },
  lastName: {
    type: String
  },
  email: {
    type: String
  },
  phone: {
    type: String
  },
  location: {
    type: String
  },
  jobTitle: {
    type: String
  },
  professionalSummary: {
    type: String
  },
  skills: [
    {
      type: String
    }
  ],

  desiredRole: {
    type: String
  },
  targetCompanies: {
    type: String
  },
  expectedSalaryRange: {
    type: String
  },
  totalInterviews: {
    type: Number,
    default: 0
  },
  averageScore: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export const Profile = mongoose.model("Profile", profileSchema);