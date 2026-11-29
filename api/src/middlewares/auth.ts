import { NextFunction, Request, Response } from "express";
import passport from "passport";

import { ForbiddenError } from "../helpers/apiError";
import { UserDocument } from "../models/User";

export const requireAuth = passport.authenticate("jwt", { session: false });

export const currentUser = (req: Request) => req.user as UserDocument;

// Routes like /orders/:id and /users/:id used to accept ANY id, so a logged-in
// user could read other people's orders or edit their profile.
export const requireSameUser = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const user = currentUser(req);
  if (!user || user.id !== req.params.id) {
    return next(new ForbiddenError("You can only access your own account"));
  }
  next();
};

export const requireAdmin = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const user = currentUser(req);
  if (!user || user.role !== "admin") {
    return next(new ForbiddenError("Admins only"));
  }
  next();
};
