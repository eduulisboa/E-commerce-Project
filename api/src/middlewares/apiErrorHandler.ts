import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

import ApiError from "../helpers/apiError";

// Express only treats a middleware as an error handler when it has exactly
// FOUR parameters. The old version had three, so every error ended up in
// Express's default HTML handler (or crashed with an undefined statusCode).
export default function apiErrorHandler(
  error: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof mongoose.Error.CastError) {
    // e.g. GET /products/not-a-valid-id
    statusCode = 404;
    message = "Resource not found";
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = error.message;
  } else {
    console.error(error);
  }

  res.status(statusCode).json({
    status: "error",
    statusCode,
    message,
  });
}
