import {
  ensureRoomFilesService,
  listFilesService,
  createFileService,
  updateFileContentService,
  renameFileService,
  deleteFileService,
} from "../services/file.service.js";

// GET /api/v1/files/:roomCode  -> returns files, creating defaults if none exist yet
export const getRoomFiles = async (req, res, next) => {
  try {
    const files = await ensureRoomFilesService(req.params.roomCode, req.user._id);
    res.json({ success: true, files });
  } catch (err) {
    next(err);
  }
};

export const createFile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) {
      return res.status(400).json({ success: false, message: "File name is required" });
    }

    const file = await createFileService(req.params.roomCode, name.trim(), req.user._id);
    res.status(201).json({ success: true, file });
  } catch (err) {
    next(err);
  }
};

export const updateFileContent = async (req, res, next) => {
  try {
    const file = await updateFileContentService(req.params.fileId, req.body.content ?? "");
    res.json({ success: true, file });
  } catch (err) {
    next(err);
  }
};

export const renameFile = async (req, res, next) => {
  try {
    const file = await renameFileService(req.params.fileId, req.body.name);
    res.json({ success: true, file });
  } catch (err) {
    next(err);
  }
};

export const deleteFile = async (req, res, next) => {
  try {
    const file = await deleteFileService(req.params.fileId);
    res.json({ success: true, file });
  } catch (err) {
    next(err);
  }
};
