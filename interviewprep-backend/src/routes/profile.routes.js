import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { changePassword, createOrUpdateProfile, getProfile } from "../controllers/profile.controller.js";

const router = express.Router();

router.route("/update-profile").post(verifyJWT, createOrUpdateProfile);
router.route("/get-profile").get(verifyJWT, getProfile);
router.route("/change-password").patch(verifyJWT, changePassword);

export default router;