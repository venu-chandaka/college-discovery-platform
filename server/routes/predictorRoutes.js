import express from "express";
import { predictColleges } from "../controllers/predictorController.js";

const router = express.Router();


router.post("/", predictColleges);

export default router;
