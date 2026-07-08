import ai from "../config/gemini";
import { CRM_PROMPT } from "../prompts/crmPrompt";
import { CRMArraySchema } from "../validators/crm.validator";
import { CRMRecord } from "../types/crm";

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function processBatch(
  rows: Record<string, unknown>[]
): Promise<CRMRecord[]> {
  const prompt = `
${CRM_PROMPT}

CSV Records:

${JSON.stringify(rows)}
`;

  let response: any;
  let lastError: any;

  // Retry up to 3 times if Gemini returns 503
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      console.log(`🤖 Gemini Attempt ${attempt}`);

      response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: prompt,
      });

      break;
    } catch (error: any) {
      lastError = error;

      console.log(`❌ Gemini Attempt ${attempt} failed`);

      // Retry only for temporary server overload
      if (error?.status === 503 && attempt < 3) {
        console.log("⏳ Gemini busy. Retrying in 3 seconds...");
        await delay(3000);
        continue;
      }

      throw error;
    }
  }

  if (!response) {
    throw lastError;
  }

  const text = response.text ?? "[]";

  console.log("\n================ GEMINI RESPONSE ================\n");
  console.log(text);
  console.log("\n=================================================\n");

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    const parsed = JSON.parse(cleaned);

    return CRMArraySchema.parse(parsed);
  } catch (error) {
    console.error("❌ Gemini returned invalid JSON");
    console.error(cleaned);

    return [];
  }
}