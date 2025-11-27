import { Request, Response } from "express";
import { Product } from "../models/product";
import { asyncHandler } from "./utils";



export const getPriceOrRating = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    $or: [{ price: { $gt: 100 } }, { rating: { $gte: 4.5 } }]
  }).lean();
  res.json(products);
});

export const getPriceAndRating = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    price: { $lte: 120 },
    rating: { $lt: 4 }
  }).lean();
  res.json(products);
});

export const getCategoryIn = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    category: { $in: ["Electronics", "Books"] }
  }).lean();
  res.json(products);
});

export const getCategoryNotApparel = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    category: { $ne: "Apparel" }
  }).lean();
  res.json(products);
});

export const getLogic1 = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    $or: [
      { category: "Electronics", price: { $lt: 150 } },
      { rating: { $gte: 4.8 } }
    ]
  }).lean();
  res.json(products);
});

export const getLogic2 = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    $or: [
      { rating: { $gte: 4, $lte: 4.5 } },
      { stock: { $gte: 20 } }
    ]
  }).lean();
  res.json(products);
});

export const getNameContainsProduct1 = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    name: { $regex: "Product 1", $options: "i" }
  }).lean();
  res.json(products);
});

export const getTagsNew = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    tags: "new"
  }).lean();
  res.json(products);
});

export const getHasTags = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    tags: { $exists: true, $ne: [] }
  }).lean();
  res.json(products);
});

export const getWithoutStock = asyncHandler(async (_req, res) => {
  const products = await Product.find({
    stock: { $exists: false }
  }).lean();
  res.json(products);
});


export const getAllProducts = asyncHandler(async (_req, res) => {
  const products = await Product.find().lean();
  res.json(products);
});
