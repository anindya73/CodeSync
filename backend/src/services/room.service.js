import Room from "../models/room.model.js";

export const createRoomService = async (roomCode, userId) => {
  const exists = await Room.findOne({ roomCode });

  if (exists) {
    throw new Error("Room already exists");
  }

  return await Room.create({
    roomCode,
    createdBy: userId,
    participants: [userId],
    language: "javascript",
    code: "",
  });
};

export const getRoomByCodeService = async (roomCode) => {
  return await Room.findOne({ roomCode }).populate(
    "participants",
    "name email",
  );
};

export const getRecentRoomsService = async (userId) => {
  return await Room.find({
    participants: userId,
  })
    .sort({ updatedAt: -1 })
    .limit(10);
};

export const getDashboardStatsService = async (userId) => {
  const totalRooms = await Room.countDocuments({
    participants: userId,
  });

  return {
    rooms: totalRooms,
    collaborations: totalRooms,
    projects: totalRooms,
    programsRun: 0,
  };
};
