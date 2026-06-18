import express, { urlencoded } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(express.json({ limit: '16kb'}));
app.use(urlencoded({extended: true, limit: '15kb'}));
app.use(cookieParser());

// import routes
import userRouter from "./routes/auth.routes.js";

// declare routes
userRouter.use("/api/auth/users", userRouter);

export { app }