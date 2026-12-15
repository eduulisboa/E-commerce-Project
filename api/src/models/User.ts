import mongoose, { Document } from "mongoose";

export type UserRole = "customer" | "admin";

export type UserDocument = Document & {
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
  role: UserRole;
};

const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
  },
  { timestamps: true }
);

// Never send the password hash to the client (it used to be included in the
// register, login and order responses).
UserSchema.set("toJSON", {
  transform: (_doc, ret: Record<string, unknown>) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model<UserDocument>("User", UserSchema);
