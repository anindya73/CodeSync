import { Router } from "express";
import {
  createVersion,
  listVersions,
  restoreVersion,
} from "../controllers/version.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT);

router.post("/:fileId", createVersion);
router.get("/:fileId", listVersions);
router.post("/restore/:versionId", restoreVersion);

export default router;
