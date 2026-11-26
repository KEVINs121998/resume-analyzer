import OpenAI from "openai";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt.js";
import { analyzeResumeLocally } from "./localAnalyzer.js";

let client;
function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not set");
  }
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return client;
}

/**
 * Run the full 10-step ATS analysis and return a parsed JSON report.
 */
export async function analyzeResume(resumeText, jobDescription) {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  let completion;
  try {
    const openai = getClient();
    completion = await openai.chat.completions.create({
      model,
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(resumeText, jobDescription) },
      ],
    });
  } catch (err) {
    const status = err.status || err.statusCode;
    const message = err.message || "OpenAI request failed";
    console.error("OpenAI analysis failed, using local fallback:", message);

    return analyzeResumeLocally(
      resumeText,
      jobDescription,
      status ? `OpenAI request failed with status ${status}: ${message}` : message
    );
  }

  const raw = completion.choices[0]?.message?.content || "{}";
  let report;
  try {
    report = JSON.parse(raw);
  } catch (e) {
    throw new Error("AI returned malformed JSON");
  }
  return report;
}
