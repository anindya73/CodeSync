import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";

const inputDir = path.join(process.cwd(), "temp", "input");

export const generateInputFile = async (input = "") => {
  if (!fs.existsSync(inputDir)) {
    fs.mkdirSync(inputDir, { recursive: true });
  }

  const fileName = `${uuid()}.txt`;

  const filePath = path.join(inputDir, fileName);

  fs.writeFileSync(filePath, input);

  return filePath;
};
