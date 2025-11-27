import { Request, Response } from "express";
import { Product } from "../models/product";
import { asyncHandler } from "./utils";

// 1. Push / Pull

export const addLimitedEditionToId5 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 5 },
    { $push: { tags: "limitedEdition" } }
  );
  res.json(result);
});

export const removePopularFromId5 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 5 },
    { $pull: { tags: "popular" } }
  );
  res.json(result);
});

export const addZaraReviewToId8 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 8 },
    { $push: { reviews: { user: "Zara", score: 5 } } }
  );
  res.json(result);
});

export const pullLowScoreReviewsFromId5 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 5 },
    { $pull: { reviews: { score: { $lt: 5 } } } }
  );
  res.json(result);
});

// 2. Array Filters

export const incReviewScoresId24 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 24 },
    { $inc: { "reviews.$[rev].score": 1 } },
    {
      arrayFilters: [{ "rev.score": { $gte: 4 } }]
    } as any
  );
  res.json(result);
});

export const setBobReviewsTo5 = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { "reviews.user": "Bob" },
    { $set: { "reviews.$[rev].score": 5 } },
    {
      arrayFilters: [{ "rev.user": "Bob" }]
    } as any
  );
  res.json(result);
});

export const removeAllLowScoreReviews = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    {},
    { $pull: { reviews: { score: { $lt: 4 } } } }
  );
  res.json(result);
});

export const addVerifiedToHighScores = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    {},
    { $set: { "reviews.$[rev].verified": true } },
    {
      arrayFilters: [{ "rev.score": { $gte: 5 } }]
    } as any
  );
  res.json(result);
});

// 3. Combined Updates

export const incAUserScoresId1 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 1 },
    { $inc: { "reviews.$[rev].score": 1 } },
    {
      arrayFilters: [
        { "rev.user": { $regex: "^A", $options: "i" }, "rev.score": { $lt: 6 } }
      ]
    } as any
  );
  res.json(result);
});

export const setScoresForSUsersId15 = asyncHandler(async (_req, res) => {
  const result = await Product.updateOne(
    { _id: 15 },
    { $set: { "reviews.$[rev].score": 4 } },
    {
      arrayFilters: [
        { "rev.user": { $regex: "S", $options: "i" }, "rev.score": { $lt: 4 } }
      ]
    } as any
  );
  res.json(result);
});

// For products where rating >= 4.5, add "topRated" to tags
export const addTopRatedTag = asyncHandler(async (_req, res) => {
  const result = await Product.updateMany(
    { rating: { $gte: 4.5 } },
    { $addToSet: { tags: "topRated" } }
  );
  res.json(result);
});
