import { ApiError } from "../utils/ApiError.js";

// Read fresh from process.env on every call rather than freezing these into
// top-level consts — module imports fully evaluate before dotenv has a
// chance to run in some load orders, which would otherwise lock in the
// fallback defaults forever regardless of what's actually in .env.
const getProvider = () => (process.env.AI_PROVIDER || "anthropic").toLowerCase();
const getAnthropicModel = () => process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";
const getGeminiModel = () => process.env.GEMINI_MODEL || "gemini-3.6-flash";
const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const GEMINI_URL = (model, key) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

const PROMPTS = {
  explain: (code, language) =>
    `Explain what the following ${language} code does. Be concise, use short paragraphs or bullet points, and call out any non-obvious logic.\n\n\`\`\`${language}\n${code}\n\`\`\``,
  bugs: (code, language) =>
    `Review the following ${language} code for bugs, edge cases, and correctness issues. List each issue with a short explanation and, where useful, a fix. If there are no bugs, say so.\n\n\`\`\`${language}\n${code}\n\`\`\``,
  optimize: (code, language) =>
    `Suggest concrete optimizations (performance, readability, or design) for the following ${language} code. Prioritize the highest-impact suggestions first and briefly justify each.\n\n\`\`\`${language}\n${code}\n\`\`\``,
  testcases: (code, language) =>
    `Generate a useful set of test cases (including edge cases) for the following ${language} code. Present them as a short list with input and expected output.\n\n\`\`\`${language}\n${code}\n\`\`\``,
};

function buildPrompt({ mode, code, language, question }) {
  if (mode === "ask") {
    if (!question?.trim()) throw new ApiError(400, "A question is required");
    return code?.trim()
      ? `Given the following ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nAnswer this question: ${question}`
      : question;
  }

  if (!PROMPTS[mode]) throw new ApiError(400, "Unknown AI action");
  if (!code?.trim()) throw new ApiError(400, "Code is required for this action");

  return PROMPTS[mode](code, language);
}

async function callAnthropic(prompt) {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new ApiError(
      500,
      "ANTHROPIC_API_KEY is not configured on the server. Add it to backend/.env.",
    );
  }

  const response = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: getAnthropicModel(),
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    throw new ApiError(response.status, `Anthropic request failed: ${await response.text()}`);
  }

  const data = await response.json();
  return (
    data.content
      ?.filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n") || ""
  );
}

async function callGemini(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    throw new ApiError(
      500,
      "GEMINI_API_KEY is not configured on the server. Add it to backend/.env.",
    );
  }

  const model = getGeminiModel();
  if (!model || typeof model !== "string") {
    throw new ApiError(500, `Resolved an invalid Gemini model: ${model}`);
  }

  const response = await fetch(GEMINI_URL(model, process.env.GEMINI_API_KEY), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    throw new ApiError(response.status, `Gemini request failed: ${await response.text()}`);
  }

  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("\n") || ""
  );
}

export const askAIService = async ({ mode, code, language, question, provider }) => {
  const prompt = buildPrompt({ mode, code, language, question });
  const selected = (provider || getProvider()).toLowerCase();

  let reply;
  if (selected === "gemini") {
    reply = await callGemini(prompt);
  } else if (selected === "anthropic") {
    reply = await callAnthropic(prompt);
  } else {
    throw new ApiError(400, `Unknown AI provider "${selected}". Use "anthropic" or "gemini".`);
  }

  return { reply, provider: selected };
};
