import { Router } from "express";
import { getRoomMessages } from "../controllers/chat.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT);
router.get("/:roomCode", getRoomMessages);

export default router;
