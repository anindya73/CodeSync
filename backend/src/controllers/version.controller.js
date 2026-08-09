import {
  createVersionService,
  listVersionsService,
  restoreVersionService,
} from "../services/version.service.js";

export const createVersion = async (req, res, next) => {
  try {
    const version = await createVersionService({
      fileId: req.params.fileId,
      message: req.body.message,
      userId: req.user._id,
      userName: req.user.name,
    });
    res.status(201).json({ success: true, version });
  } catch (err) {
    next(err);
  }
};

export const listVersions = async (req, res, next) => {
  try {
    const versions = await listVersionsService(req.params.fileId);
    res.json({ success: true, versions });
  } catch (err) {
    next(err);
  }
};

export const restoreVersion = async (req, res, next) => {
  try {
    const file = await restoreVersionService(req.params.versionId);
    res.json({ success: true, file });
  } catch (err) {
    next(err);
  }
};
