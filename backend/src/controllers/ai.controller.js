import { askAIService } from "../services/ai.service.js";

export const askAI = async (req, res, next) => {
  try {
    const { mode, code, language, question, provider } = req.body;
    const result = await askAIService({ mode, code, language, question, provider });
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};
