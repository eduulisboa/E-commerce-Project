import mongoose, { Document } from "mongoose";

export type ProductOrder = {
  productId: mongoose.Types.ObjectId;
  title: string;
  price: number;
  image?: string;
  quantity: number;
};

const ProductOrderSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    title: { type: String, required: true },
    // Price is copied at checkout time, so old orders keep the price paid
    price: { type: Number, required: true },
    image: { type: String },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

export type OrderDocument = Document & {
  products: ProductOrder[];
  userId: mongoose.Types.ObjectId;
  total: number;
  createdAt: Date;
  updatedAt: Date;
};

const OrderSchema = new mongoose.Schema(
  {
    products: {
      type: [ProductOrderSchema],
      validate: [
        (list: unknown[]) => list.length > 0,
        "An order needs at least one product",
      ],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    total: { type: Number, required: true },
  },
  // Replaces the old misspelled "createdAT" field, which is why order dates
  // showed up as "Invalid Date" on the frontend
  { timestamps: true }
);

export default mongoose.model<OrderDocument>("Order", OrderSchema);
