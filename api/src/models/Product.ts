import mongoose, { Document } from "mongoose";

export type ProductDocument = Document & {
  title: string;
  price: number;
  image?: string;
  description?: string;
  category?: string;
};

export const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String },
    description: { type: String, default: "" },
    category: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model<ProductDocument>("Product", ProductSchema);
