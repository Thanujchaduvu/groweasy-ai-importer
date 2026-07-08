import { Router } from "express";
import { upload } from "../middleware/upload";
import { uploadCSV } from "../controllers/upload.controller";

const router = Router();

// Test route
router.get("/", (_, res) => {
  res.json({
    success: true,
    message: "Upload API is working. Use POST to upload a CSV."
  });
});

// Upload CSV
router.post("/", upload.single("file"), uploadCSV);

export default router;