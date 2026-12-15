import { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User, { UserDocument } from "../models/User";
import UserServices from "../services/users";
import {
  BadRequestError,
  ConflictError,
  UnauthorizedError,
} from "../helpers/apiError";
import { currentUser } from "../middlewares/auth";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const signToken = (user: UserDocument) =>
  jwt.sign(
    { _id: user.id, email: user.email },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

export const createUser = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const { email, password, firstName, lastName } = request.body;

    if (typeof email !== "string" || !EMAIL_REGEX.test(email)) {
      throw new BadRequestError("Please enter a valid email address");
    }
    if (typeof password !== "string" || password.length < 6) {
      throw new BadRequestError("Password must be at least 6 characters");
    }
    if (await UserServices.findUserByEmail(email)) {
      throw new ConflictError("An account with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // firstName/lastName were sent by the form but never saved before
    const userInformation = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
    });
    const newUser = await UserServices.createUserService(userInformation);
    response.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

export const logInWithPassword = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = request.body;
    if (typeof email !== "string" || typeof password !== "string") {
      throw new BadRequestError("Email and password are required");
    }

    const userData = await UserServices.findUserByEmail(email);
    // Same message for wrong email and wrong password, so attackers can't
    // find out which emails are registered
    if (!userData || !(await bcrypt.compare(password, userData.password))) {
      throw new UnauthorizedError("Wrong email or password");
    }

    response.json({ userData, token: signToken(userData) });
  } catch (error) {
    next(error);
  }
};

// Lets the frontend restore the session after a page refresh
export const getMe = (request: Request, response: Response) => {
  response.json(currentUser(request));
};

export const updateUserController = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    // Only allow safe fields. Before, the whole body was passed to the
    // database, so a user could overwrite their email, password or role.
    const { firstName, lastName } = request.body;
    const updatedUser = await UserServices.updateUser(request.params.id, {
      firstName,
      lastName,
    });
    response.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};
