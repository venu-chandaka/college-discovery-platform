import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  saveCollege,
  getSavedColleges,
  removeSavedCollege,
} from "../controllers/userController.js";

const router = express.Router();

router.post(
  "/save/:id",
  protect,
  saveCollege
);

router.get(
  "/saved",
  protect,
  getSavedColleges
);

router.delete(
  "/saved/:id",
  protect,
  removeSavedCollege
);

export default router;