import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { cookieOptions } from "../utils/cookieOptions.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateAccessAndRefreshTokens.js";
import bcrypt from "bcryptjs";


const registerUser = asyncHandler(async (req, res) => {
  console.log("Register user API HIT!");
  const { username, email, password } = req.body;

  const alreadyExist = await User.findOne({ email });
  if (alreadyExist) {
    throw new ApiError(400, "User already exist");
  }

  const user = await User.create({
    username,
    email,
    password
  })

  const { accessToken, refreshToken } = await user.generateTokens();

  const createdUser = await User.findById(user._id).select("-refreshToken -password");

  return res
    .status(201)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        createdUser,
        "User registered successfully"
      )
    )
});

const loginUser = asyncHandler(async (req, res) => {
  console.log("Login API HIT!");
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(400, "User not found!");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = await user.generateTokens();

  const loggedInUser = await User.findById(user._id).select("-refreshToken");

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        loggedInUser,
        "User loggedIn successfully"
      )
    )
});

const logoutUser = asyncHandler(async (req, res) => {
  console.log("Logout API HIT!");
  const userId = req.user?._id;

  await User.findByIdAndUpdate(userId, {
    $unset: {
      refreshToken: 1
    }
  },
    {
      returnDocument: "after"
    }
  );

  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(
      new ApiResponse(
        200,
        {},
        "User loggedOut successfully"
      )
    )
});

const getCurrentUser = asyncHandler(async (req, res) => {
  console.log("Current user API HIT!");
  const userId = req.user?._id;

  const currentUser = await User.findById(userId).select("-refreshToken");

  if (!currentUser) {
    throw new ApiError(400, "User not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        currentUser,
        "Current user fetched successfully"
      )
    )
});

const generateAccessRefreshToken = asyncHandler(async (req, res) => {
  console.log("Refresh Token endpoint hit");
  const incomingRefreshToken = req.cookies?.refreshToken || "";

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Refresh Token invalid or expired!");
  }

  const decodedToken = await jwt.verify(incomingRefreshToken, env.REFRESH_TOKEN_SECRET);

  const userId = decodedToken?.userId;

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(400, "Unauthorized user!")
  }

  const validToken = await bcrypt.compare(incomingRefreshToken, user.refreshToken);

  if (!validToken) {
    throw new ApiError(400, "Refresh Token is invalid");
  }

  const { accessToken, refreshToken } = await user.generateTokens();

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        {},
        "Access and Refresh tokens generated successfully"
      )
    )
});

export {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  generateAccessRefreshToken
}