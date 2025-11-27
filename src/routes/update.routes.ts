import { Router } from "express";
import {
  incStockElectronics,
  setRating8And17,
  unsetTagsApparel,
  renamePriceToCost,
  updateId5StockAndRating,
  updateId8PriceAndStock
} from "../controllers/update.controller";

const router = Router();

router.patch("/electronics-stock-inc", incStockElectronics);
router.patch("/rating-8-17", setRating8And17);
router.patch("/unset-tags-apparel", unsetTagsApparel);
router.patch("/rename-price-cost", renamePriceToCost);
router.patch("/id5-stock-rating", updateId5StockAndRating);
router.patch("/id8-price-stock", updateId8PriceAndStock);

export default router;
