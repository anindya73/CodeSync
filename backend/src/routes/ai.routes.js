import { Router } from "express";
import { askAI } from "../controllers/ai.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT);
router.post("/", askAI);

export default router;
