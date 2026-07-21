import express, { urlencoded } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";

const app = express();

app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json({ limit: '16kb' }));
app.use(urlencoded({ extended: true, limit: '15kb' }));
app.use(cookieParser());

// import routes
import userRouter from "./routes/auth.routes.js";
import resumeRouter from "./routes/resume.routes.js";
import analysisRouter from "./routes/analysis.routes.js";
import interviewRouter from "./routes/interview.routes.js";
import feedbackRouter from "./routes/feedback.routes.js";
import profileRouter from "./routes/profile.routes.js";
import activityRouter from "./routes/activity.routes.js"
import { errorMiddleware } from "./middlewares/error.middleware.js";

// declare routes
app.use("/api/v1/auth", userRouter);
app.use("/api/v1/resumes", resumeRouter);
app.use("/api/v1/analysis", analysisRouter);
app.use("/api/v1/interview", interviewRouter);
app.use("/api/v1/feedback", feedbackRouter);
app.use("/api/v1/profile", profileRouter);
app.use("/api/v1/activity", activityRouter);

app.use(errorMiddleware);

export { app }