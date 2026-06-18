import express from "express";
import { registerUser } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.route("/register").post(validate, registerUser);

export default router;