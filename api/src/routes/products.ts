import { Router } from "express";

import {
  createProduct,
  getAllProducts,
  getProductById,
} from "../controllers/products";
import { requireAdmin, requireAuth } from "../middlewares/auth";

const productRouter = Router();

productRouter.get("/", getAllProducts);
productRouter.get("/:id", getProductById);
// Used to be open to anyone on the internet
productRouter.post("/", requireAuth, requireAdmin, createProduct);

export default productRouter;
