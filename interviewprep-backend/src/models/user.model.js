import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken } from "../utils/generateAccessAndRefreshTokens.js";

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    minLength: 3,
    maxLength: 30
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  role: {
    type: String,
    default: "user"
  },
  avatar: {
    type: String,
    default: ""
  },
  refreshToken: {
    type: String,
    default: ""
  }
}, { timestamps: true })

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
})

userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateTokens = async function () {
  const accessToken = await generateAccessToken(this._id);
  const refreshToken = await generateRefreshToken(this._id);

  this.refreshToken = await bcrypt.hash(refreshToken, 10);
  await this.save({ validateBeforeSave: false });

  return {
    accessToken,
    refreshToken
  };
}

export const User = mongoose.model("User", userSchema);