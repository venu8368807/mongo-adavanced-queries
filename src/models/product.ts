import { Schema, model, Document } from "mongoose";

export interface IReview {
  user: string;
  score: number;
  verified?: boolean;
}

export interface IProduct extends Document {
  _id: number; // numeric _id as in assignment
  name: string;
  category: string;
  price?: number; // will get renamed to cost for some docs
  cost?: number;
  rating: number;
  tags?: string[];
  stock?: number;
  reviews: IReview[];
}

const ReviewSchema = new Schema<IReview>(
  {
    user: { type: String, required: true },
    score: { type: Number, required: true },
    verified: { type: Boolean, default: false }
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number },
  cost: { type: Number }, // for $rename price -> cost
  rating: { type: Number, required: true },
  tags: [{ type: String }],
  stock: { type: Number },
  reviews: { type: [ReviewSchema], default: [] }
});

export const Product = model<IProduct>("Product", ProductSchema);
