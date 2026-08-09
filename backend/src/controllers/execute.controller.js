import {
  compileCpp,
  compileC,
  compilePython,
  compileJava,
  compileJavaScript,
} from "../services/compiler.service.js";

const RUNNERS = {
  cpp: compileCpp,
  c: compileC,
  python: compilePython,
  py: compilePython,
  java: compileJava,
  javascript: compileJavaScript,
  js: compileJavaScript,
};

export async function executeCode(req, res) {
  try {
    const { language, code, input = "" } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    const runner = RUNNERS[language];

    if (!runner) {
      return res.status(400).json({
        success: false,
        message: `Unsupported language "${language}". Supported: C++, C, Python, Java, JavaScript.`,
      });
    }

    const result = await runner(code, input);

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}
