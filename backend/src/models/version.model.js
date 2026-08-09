import mongoose from "mongoose";

const versionSchema = new mongoose.Schema(
  {
    roomCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      index: true,
    },

    file: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "File",
      required: true,
      index: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      default: "",
    },

    message: {
      type: String,
      default: "",
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    createdByName: {
      type: String,
      default: "Unknown",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Version", versionSchema);
