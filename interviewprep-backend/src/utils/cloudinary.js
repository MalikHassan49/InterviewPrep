import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { env } from "../config/env.js";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) {
    return null;
  };
  try {
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "raw"
    });
    console.log("file uploaded successfully");
    return response;
  } catch (error) {
    console.log("Cloudinary Upload Error: ", error.message);
    return null;
  } finally {
    if (localFilePath && fs.existsSync(localFilePath)) {
      await fs.promises.unlink(localFilePath);
    }
    console.log("Local file removed");
  }
}

const removeFromCloudinary = async (publicId) => {
  try {
    const response = await cloudinary.uploader.destroy(publicId, {
      resource_type: "raw"
    });
    console.log(response);
    return response;
  } catch (error) {
    console.log("Failed to remove file from cloudinary", error);
    return null;
  }
}

export { uploadOnCloudinary, removeFromCloudinary }