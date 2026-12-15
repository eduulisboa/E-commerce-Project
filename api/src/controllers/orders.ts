import { Request, Response, NextFunction } from "express";

import orderServices from "../services/orders";

export const createOrderController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const order = await orderServices.createOrder(
      req.params.id,
      req.body.productList
    );
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrderListByUserId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const orderList = await orderServices.getOrderByUserId(req.params.id);
    res.status(200).json(orderList);
  } catch (error) {
    next(error);
  }
};
