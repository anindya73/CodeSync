import File from "../models/file.model.js";
import { ApiError } from "../utils/ApiError.js";

const DEFAULT_FILES = [
  { name: "main.cpp", language: "cpp", isEntry: true, content: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, CodeSync!\" << endl;\n    return 0;\n}\n" },
  { name: "input.txt", language: "plaintext", content: "" },
  { name: "README.md", language: "markdown", content: "# New Room\n\nStart collaborating!\n" },
];

export const ensureRoomFilesService = async (roomCode, userId) => {
  const existing = await File.find({ roomCode });
  if (existing.length > 0) return existing;

  const created = await File.insertMany(
    DEFAULT_FILES.map((f) => ({ ...f, roomCode, createdBy: userId })),
  );

  return created;
};

export const listFilesService = async (roomCode) => {
  return await File.find({ roomCode }).sort({ createdAt: 1 });
};

export const createFileService = async (roomCode, name, userId) => {
  const exists = await File.findOne({ roomCode, name });
  if (exists) throw new ApiError(409, "A file with that name already exists");

  return await File.create({
    roomCode,
    name,
    content: "",
    language: inferLanguage(name),
    createdBy: userId,
  });
};

export const updateFileContentService = async (fileId, content) => {
  return await File.findByIdAndUpdate(
    fileId,
    { content },
    { new: true },
  );
};

export const renameFileService = async (fileId, newName) => {
  return await File.findByIdAndUpdate(
    fileId,
    { name: newName, language: inferLanguage(newName) },
    { new: true },
  );
};

export const deleteFileService = async (fileId) => {
  const file = await File.findById(fileId);
  if (!file) throw new ApiError(404, "File not found");
  if (file.isEntry) throw new ApiError(400, "Cannot delete the entry file");

  await file.deleteOne();
  return file;
};

export const inferLanguage = (filename) => {
  const ext = filename.split(".").pop().toLowerCase();
  const map = {
    cpp: "cpp",
    cc: "cpp",
    c: "c",
    java: "java",
    py: "python",
    js: "javascript",
    ts: "typescript",
    txt: "plaintext",
    md: "markdown",
    json: "json",
  };
  return map[ext] || "plaintext";
};
