import express from "express";
import { deleteResume, getResume, replaceResume, uploadResume } from "../controllers/resume.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

router.route("/upload-resume").post(verifyJWT, upload.single("resume"), uploadResume);
router.route("/get-resume").get(verifyJWT, getResume);
router.route("/delete-resume").delete(verifyJWT, deleteResume);
router.route("/replace-resume").patch(verifyJWT, upload.single("resume"), replaceResume);
export default router;