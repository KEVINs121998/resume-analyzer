import { Router } from "express";
import {
  createAnalysis,
  listAnalyses,
  getAnalysis,
  deleteAnalysis,
} from "../controllers/analysisController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(protect);

router.post("/", upload.single("resume"), createAnalysis);
router.get("/", listAnalyses);
router.get("/:id", getAnalysis);
router.delete("/:id", deleteAnalysis);

export default router;
