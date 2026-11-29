import mongoose from "mongoose";

import { BadRequestError } from "../helpers/apiError";
import Order, { OrderDocument, ProductOrder } from "../models/Order";
import Product from "../models/Product";

export type CartLine = { productId: string; quantity: number };

// Builds the order from the database prices, not from what the browser sends.
// Before, a user could edit the request and buy everything for $0.
const createOrder = async (
  userId: string,
  cart: CartLine[]
): Promise<OrderDocument> => {
  if (!Array.isArray(cart) || cart.length === 0) {
    throw new BadRequestError("Your cart is empty");
  }

  const ids = cart.map((line) => line.productId);
  if (!ids.every((id) => mongoose.isValidObjectId(id))) {
    throw new BadRequestError("Invalid product in cart");
  }

  const products = await Product.find({ _id: { $in: ids } });

  const lines: ProductOrder[] = cart.map((line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) {
      throw new BadRequestError(`Product ${line.productId} no longer exists`);
    }
    const quantity = Math.floor(Number(line.quantity));
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
      throw new BadRequestError(`Invalid quantity for ${product.title}`);
    }
    return {
      productId: product._id as mongoose.Types.ObjectId,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity,
    };
  });

  const total =
    Math.round(
      lines.reduce((sum, line) => sum + line.price * line.quantity, 0) * 100
    ) / 100;

  const order = new Order({ userId, products: lines, total });
  return await order.save();
};

const getOrderByUserId = async (userId: string): Promise<OrderDocument[]> => {
  // The old version used .populate("userId"), which sent the user's password
  // hash along with every order. We don't need the user data here at all.
  return await Order.find({ userId }).sort({ createdAt: -1 });
};

export default { createOrder, getOrderByUserId };
