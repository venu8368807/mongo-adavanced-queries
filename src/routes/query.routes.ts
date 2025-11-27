import { Router } from "express";
import { getAllProducts } from "../controllers/query.controller";
import {
  getPriceOrRating,
  getPriceAndRating,
  getCategoryIn,
  getCategoryNotApparel,
  getLogic1,
  getLogic2,
  getNameContainsProduct1,
  getTagsNew,
  getHasTags,
  getWithoutStock
} from "../controllers/query.controller";

const router = Router();

router.get("/price-or-rating", getPriceOrRating);
router.get("/price-and-rating", getPriceAndRating);
router.get("/category-in", getCategoryIn);
router.get("/category-not-apparel", getCategoryNotApparel);
router.get("/logic-1", getLogic1);
router.get("/logic-2", getLogic2);
router.get("/name-product1", getNameContainsProduct1);
router.get("/tags-new", getTagsNew);
router.get("/has-tags", getHasTags);
router.get("/without-stock", getWithoutStock);

router.get("/all", getAllProducts);

export default router;
