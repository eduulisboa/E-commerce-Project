import { Router } from "express";

import {
  createOrderController,
  getOrderListByUserId,
} from "../controllers/orders";
import { requireAuth, requireSameUser } from "../middlewares/auth";

const orderRouter = Router();

orderRouter.post("/:id", requireAuth, requireSameUser, createOrderController);
orderRouter.get("/:id", requireAuth, requireSameUser, getOrderListByUserId);

export default orderRouter;
