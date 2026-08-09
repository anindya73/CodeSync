import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";

const dirCodes = path.join(process.cwd(), "temp");

const languageMap = {
  cpp: "cpp",
  python: "py",
  py: "py",
  java: "java",
  javascript: "js",
  js: "js",
};

export const generateFile = async (language, code) => {
  const extension = languageMap[language];

  if (!extension) {
    throw new Error("Unsupported language");
  }

  const languageDir = path.join(dirCodes, extension);

  if (!fs.existsSync(languageDir)) {
    fs.mkdirSync(languageDir, { recursive: true });
  }

  const jobId = uuid();

  const fileName = extension === "java" ? "Main.java" : `${jobId}.${extension}`;

  const filePath = path.join(languageDir, fileName);

  fs.writeFileSync(filePath, code);

  return filePath;
};
