
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is missing!");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function main() {
  const prompt = process.argv.slice(2).join(" ") ||
    "Hello Gemini! Introduce yourself.";

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt
  });

  console.log(response.text);
}

main().catch((error) => {
  console.error("Gemini API error:", error.message);
  process.exit(1);
});
