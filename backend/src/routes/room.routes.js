import { Router } from "express";

import {
  createRoom,
  dashboardStats,
  getRoom,
  recentRooms,
} from "../controllers/room.controller.js";

import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT);

router.post("/", createRoom);

router.get("/recent", recentRooms);

router.get("/dashboard", dashboardStats);

router.get("/:roomCode", getRoom);

export default router;
