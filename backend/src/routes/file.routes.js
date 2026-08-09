import { Router } from "express";
import {
  getRoomFiles,
  createFile,
  updateFileContent,
  renameFile,
  deleteFile,
} from "../controllers/file.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT);

router.get("/:roomCode", getRoomFiles);
router.post("/:roomCode", createFile);
router.patch("/item/:fileId", updateFileContent);
router.patch("/item/:fileId/rename", renameFile);
router.delete("/item/:fileId", deleteFile);

export default router;
