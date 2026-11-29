import Express from "express";
import cors from "cors";
import passport from "passport";

import productRouter from "./routes/products";
import userRouter from "./routes/users";
import orderRouter from "./routes/orders";
import apiErrorHandler from "./middlewares/apiErrorHandler";
import { jwtStrategy } from "./config/passport";
import { NotFoundError } from "./helpers/apiError";

const app = Express();

app.use(Express.json());
app.use(
  cors({
    // Comma separated list, e.g. "http://localhost:3000,https://my-shop.netlify.app"
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : "*",
  })
);
app.use(passport.initialize());
passport.use(jwtStrategy);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/products", productRouter);
app.use("/users", userRouter);
app.use("/orders", orderRouter);

app.use((req, _res, next) => {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
});

app.use(apiErrorHandler);

export default app;
