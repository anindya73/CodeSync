import {
  createRoomService,
  getDashboardStatsService,
  getRecentRoomsService,
  getRoomByCodeService,
} from "../services/room.service.js";

export const createRoom = async (req, res, next) => {
  try {
    const { roomCode } = req.body;

    const room = await createRoomService(roomCode, req.user._id);

    res.status(201).json({
      success: true,
      room,
    });
  } catch (err) {
    next(err);
  }
};

export const getRoom = async (req, res, next) => {
  try {
    const room = await getRoomByCodeService(req.params.roomCode);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    res.json({
      success: true,
      room,
    });
  } catch (err) {
    next(err);
  }
};

export const recentRooms = async (req, res, next) => {
  try {
    const rooms = await getRecentRoomsService(req.user._id);

    res.json({
      success: true,
      rooms,
    });
  } catch (err) {
    next(err);
  }
};

export const dashboardStats = async (req, res, next) => {
  try {
    const stats = await getDashboardStatsService(req.user._id);

    res.json({
      success: true,
      stats,
    });
  } catch (err) {
    next(err);
  }
};
