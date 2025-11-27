import { Request, Response } from "express";
import { Product } from "../models/Product";
import { asyncHandler } from "./utils";

export const incStockElectronics = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { category: "Electronics" },
    { $inc: { stock: 10 } }
  );
  res.json(result);
});

export const setRating8And17 = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { _id: { $in: [8, 17] } },
    { $set: { rating: 4.7 } }
  );
  res.json(result);
});

export const unsetTagsApparel = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { category: "Apparel" },
    { $unset: { tags: "" } }
  );
  res.json(result);
});

export const renamePriceToCost = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { _id: { $in: [1, 3] } },
    { $rename: { price: "cost" } }
  );
  res.json(result);
});

export const updateId5StockAndRating = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 5 },
    {
      $inc: { stock: 5 },
      $set: { rating: 4.8 }
    }
  );
  res.json(result);
});

export const updateId8PriceAndStock = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 8 },
    {
      $mul: { price: 1.05 },
      $inc: { stock: 5 }
    }
  );
  res.json(result);
});
