import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import dotenv from "dotenv";

import UserServices from "../services/users";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

export const jwtStrategy = new JwtStrategy(
  {
    secretOrKey: JWT_SECRET,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  },
  async (payload, done) => {
    // Without try/catch a deleted user made the request hang forever
    try {
      const foundUser = await UserServices.findUserById(payload._id);
      if (!foundUser) {
        return done(null, false);
      }
      return done(null, foundUser);
    } catch (error) {
      return done(error, false);
    }
  }
);
