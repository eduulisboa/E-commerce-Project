// Must be the first import so every other module sees the .env values
import "dotenv/config";
import mongoose from "mongoose";

import app from "./app";

// Hosting platforms (Render, Railway, Heroku...) assign the port through
// the PORT env variable. Hardcoding 8000 makes the deploy fail.
const port = Number(process.env.PORT) || 8000;

const requiredEnv = ["MONGODB_URI", "JWT_SECRET"];
const missing = requiredEnv.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(
    `Missing environment variables: ${missing.join(", ")}. ` +
      "Copy api/.env.example to api/.env and fill them in."
  );
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI as string)
  .then(() => {
    app.listen(port, () => {
      console.log(`HTTP server running on http://localhost:${port}`);
    });
  })
  .catch((error: Error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  });
