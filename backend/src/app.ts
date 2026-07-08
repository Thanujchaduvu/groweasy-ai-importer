import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import uploadRoutes from "./routes/upload.routes";
import ai from "./config/gemini";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/api/health", (_, res) => {
  res.json({
    success: true,
    message: "GrowEasy Backend Running 🚀",
  });
});

// Gemini Test
app.get("/api/gemini-test", async (_, res) => {
  try {
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: "Reply with exactly: Gemini Connected",
    });

    res.json({
      success: true,
      response: response.text,
    });
  } catch (error: any) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Upload Route
app.use("/api/upload", uploadRoutes);

export default app;