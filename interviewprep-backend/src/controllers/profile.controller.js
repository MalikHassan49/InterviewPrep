
import { Activity } from "../models/activity.model.js";
import { Analysis } from "../models/analysis.model.js";
import { MockInterview } from "../models/mockInterview.model.js";
import { Profile } from "../models/profile.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const createOrUpdateProfile = asyncHandler(async (req, res) => {
  console.log("Create or update profile API HIT!");
  const owner = req.user?._id;

  const {
    firstName,
    lastName,
    phone,
    location,
    jobTitle,
    professionalSummary,
    skills,
    desiredRole,
    targetCompanies,
    expectedSalaryRange
  } = req.body;

  const user = await User.findById(req.user?._id);



  const profile = await Profile.findOneAndUpdate(
    { owner },
    {
      firstName,
      lastName,
      phone,
      location,
      jobTitle,
      professionalSummary,
      skills,
      desiredRole,
      targetCompanies,
      expectedSalaryRange
    },
    {
      returnDocument: "after",
      upsert: true
    }
  );

  await Activity.create({
    owner: req.user?._id,
    type: "profile_updated",
    title: "Profile Updated",
    description: `${skills?.length} skills updated`
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        profile,
        "Profile saved successfully"
      )
    )
});

const getProfile = asyncHandler(async (req, res) => {
  console.log("Get Profile API HIT!");
  const owner = req.user?._id;

  const user = await User.findById(req.user?._id);

  const profile = await Profile.findOne({ owner });

  const analysis = await Analysis.findOne({ owner }).populate("resumeId", " originalName createdAt");

  if (!profile) {
   profile = await Profile.create({
      owner,
      firstName: "",
      lastName: "",
      phone: "",
      location: "",
      jobTitle: "",
      professionalSummary: "",
      skills: [],
      desiredRole: "",
      targetCompanies: "",
      expectedSalaryRange: ""
   });
  }

  // interview this month

  const startOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  );

  const interviewsThisMonth = await MockInterview.countDocuments({
    owner: req.user?._id,
    isCompleted: true,
    completedAt: {
      $gte: startOfMonth
    }
  });

  // Recent interviews
  const recentInterviews = await MockInterview.find({
    owner: req.user?._id,
    isCompleted: true
  })
    .sort({
      completedAt: -1
    })
    .limit(2);
    console.log("RecentInterviews: ", recentInterviews);

    let scoreDifference = 0;
    if (recentInterviews.length >= 2) {
      scoreDifference = recentInterviews[0].overallScore - recentInterviews[1].overallScore;
    }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {
          profile,
          interviewsThisMonth,
          scoreDifference,
          email: user.email,
          resume: analysis?.resumeId
            ? {
              originalName: analysis.resumeId.originalName,
              uploadedAt: analysis.resumeId.createdAt
            } : null,
          analysis: analysis
            ? {
              atsScore: analysis.atsScore,
              status: "Analyzed"
            } :
            {
              atsScore: 0,
              status: "Not Analyzed"
            }
        },
        "Profile fetched successfully"
      )
    )
});

const changePassword = asyncHandler(async (req, res) => {
  console.log("Change Password API HIT!");
  const { currentPassword, newPassword, confirmNewPassword } = req.body;

  if (!currentPassword
    || !newPassword
    || !confirmNewPassword
  ) {
    throw new ApiError(404, "All fields are required");
  }

  if (newPassword.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters");
  }

  const userId = req.user?._id;

  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(currentPassword);

  if (!isPasswordCorrect) {
    throw new ApiError(400, "Password is not correct");
  }

  if (newPassword !== confirmNewPassword) {
    throw new ApiError(400, "New password is not equal to confirm password");
  }

  if (currentPassword === newPassword) {
    throw new ApiError(400, "New password must be different from the current password");
  }

  user.password = newPassword;
  await user.save();

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {},
        "Password change successfully"
      )
    )
});


export { createOrUpdateProfile, getProfile, changePassword }