import express from "express";
import { connnectDB } from "./db/db.js";
import { app } from "./app.js";
import { env } from "./config/env.js";


connnectDB()
  .then(() => {
    const server = app.listen(env.PORT || 4550, () => {
      console.log(`Server is listening on PORT ${env.PORT}`);
      server.on("error", (error) => {
        console.log("Server error: ", error);
        throw error;
      });
    })
  })
  .catch((error) => {
    console.log("MongoDB connection failed: ", error);
  })