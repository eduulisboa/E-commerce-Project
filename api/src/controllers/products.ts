import { NextFunction, Request, Response } from "express";

import Product from "../models/Product";
import {
  createProductService,
  getProductByIdServices,
  getProductList,
} from "../services/products";

export const getAllProducts = async (
  _request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const productList = await getProductList();
    response.status(200).json(productList);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const product = await getProductByIdServices(request.params.id);
    response.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const { title, price, image, description, category } = request.body;
    const productInformation = new Product({
      title,
      price,
      image,
      description,
      category,
    });
    const product = await createProductService(productInformation);
    response.status(201).json(product);
  } catch (error) {
    next(error);
  }
};
