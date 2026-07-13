import { Analysis } from "../models/analysis.model.js";
import { Resume } from "../models/resume.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { removeFromCloudinary, uploadOnCloudinary } from "../utils/cloudinary.js";


const uploadResume = asyncHandler(async (req, res) => {
  console.log("Req File: ", req.file);
  console.log("Req body: ", req.body);
  console.log("Req User: ", req.user);
  const localFilePath = req.file?.path;
  const originalName = req.file?.originalname;
  const fileSize = req.file?.size;

  if (!localFilePath) {
    throw new ApiError(400, "File path is required");
  }

  const existingResume = await Resume.findOne({
    owner: req.user?._id
  });

  if (existingResume) {
    throw new ApiError(400, "File already exist");
  }

  const response = await uploadOnCloudinary(localFilePath);
  if (!response) {
    throw new ApiError(500, "Failed to uplaod resume on cloudinary");
  }

  const resume = await Resume.create({
    owner: req.user?._id,
    resumeUrl: response.secure_url,
    publicId: response.public_id,
    originalName,
    fileSize,
    mimeType: req.file.mimetype
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        resume,
        "Resume uploaded successfully"
      )
    )
});

const getResume = asyncHandler(async (req, res) => {
  console.log("Get Resume API HIT");
  const userId = req.user?._id;

  const resume = await Resume.findOne({
    owner: userId
  });

  if (!resume) {
    throw new ApiError(400, "Resume not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        resume,
        "Resume data fetched successfully"
      )
    )
})

const deleteResume = asyncHandler(async (req, res) => {
  console.log("Delete Resume API HIT");
  const userId = req.user?._id;

  const resume = await Resume.findOne({ owner: userId });

  if (!resume) {
    throw new ApiError(400, "Resume not found");
  }

  const publicId = resume.publicId;

  const deletedFile = await removeFromCloudinary(publicId);

  if (!deletedFile) {
    throw new ApiError(500, "Failed to delete file from cloudinary");
  }

  await Resume.findByIdAndDelete(resume._id);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {},
        "Resume deleted successfully"
      )
    )
})

const replaceResume = asyncHandler(async (req, res) => {
  console.log("Replace Resume API HIT!");
  const localFilePath = req.file?.path;
  const userId = req.user?._id;

  if (!localFilePath) {
    throw new ApiError(400, "File path is required");
  }

  const oldResume = await Resume.findOne(
    {
      owner: userId
    }
  );

  if (!oldResume) {
    throw new ApiError(404, "Resume not found!");
  }

  const uploadedFile = await uploadOnCloudinary(localFilePath);

  if (!uploadedFile) {
    throw new ApiError(400, "Failed to upload file on cloudinary");
  }


  const deletedFile = await removeFromCloudinary(oldResume.publicId);

  if (!deletedFile && deletedFile.result != "ok") {
    throw new ApiError(500, "Failed to delete old Resume from cloudinary");
  }

  oldResume.owner = userId;
  oldResume.resumeUrl = uploadedFile.secure_url;
  oldResume.publicId = uploadedFile.public_id;
  oldResume.originalName = req.file?.originalname;
  oldResume.fileSize = req.file?.size;
  oldResume.mimeType = req.file?.mimetype;

  const updatedResume = await oldResume.save();
  const analysis = await Analysis.findOneAndDelete({
    resumeId: oldResume?._id
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        updatedResume,
        "Resume update successfully"
      )
    )
})

export { uploadResume, getResume, deleteResume, replaceResume }