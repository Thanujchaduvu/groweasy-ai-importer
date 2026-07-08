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

// Gemini Test Route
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

// ✅ Test OpenAI Connection
app.get("/api/openai-test", async (_, res) => {
  try {
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: "Reply with exactly: OpenAI Connected",
    });

    res.json({
      success: true,
      response: response.output_text,
    });
  } catch (error: any) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
});

// Register upload route
app.use("/api/upload", uploadRoutes);

export default app;