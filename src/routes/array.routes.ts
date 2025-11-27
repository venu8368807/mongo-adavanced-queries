import { Router } from "express";
import {
  addLimitedEditionToId5,
  removePopularFromId5,
  addZaraReviewToId8,
  pullLowScoreReviewsFromId5,
  incReviewScoresId24,
  setBobReviewsTo5,
  removeAllLowScoreReviews,
  addVerifiedToHighScores,
  incAUserScoresId1,
  setScoresForSUsersId15,
  addTopRatedTag
} from "../controllers/array.controller";

const router = Router();

// Push / pull
router.patch("/id5-add-limitedEdition", addLimitedEditionToId5);
router.patch("/id5-remove-popular", removePopularFromId5);
router.patch("/id8-add-zara-review", addZaraReviewToId8);
router.patch("/id5-remove-low-reviews", pullLowScoreReviewsFromId5);

// Array filters
router.patch("/id24-inc-high-scores", incReviewScoresId24);
router.patch("/bob-reviews-to-5", setBobReviewsTo5);
router.patch("/remove-low-scores", removeAllLowScoreReviews);
router.patch("/add-verified-to-high", addVerifiedToHighScores);

// Combined
router.patch("/id1-inc-A-users", incAUserScoresId1);
router.patch("/id15-set-S-users", setScoresForSUsersId15);
router.patch("/add-topRated-tag", addTopRatedTag);

export default router;
