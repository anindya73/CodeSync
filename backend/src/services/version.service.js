import Version from "../models/version.model.js";
import File from "../models/file.model.js";
import { ApiError } from "../utils/ApiError.js";

export const createVersionService = async ({ fileId, message, userId, userName }) => {
  const file = await File.findById(fileId);
  if (!file) throw new ApiError(404, "File not found");

  return await Version.create({
    roomCode: file.roomCode,
    file: file._id,
    fileName: file.name,
    content: file.content,
    message: message || "",
    createdBy: userId,
    createdByName: userName,
  });
};

export const listVersionsService = async (fileId) => {
  return await Version.find({ file: fileId }).sort({ createdAt: -1 }).limit(50);
};

export const restoreVersionService = async (versionId) => {
  const version = await Version.findById(versionId);
  if (!version) throw new ApiError(404, "Version not found");

  const file = await File.findByIdAndUpdate(
    version.file,
    { content: version.content },
    { new: true },
  );

  if (!file) throw new ApiError(404, "File no longer exists");

  return file;
};
