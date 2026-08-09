import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    roomCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    language: {
      type: String,
      default: "cpp",
    },

    content: {
      type: String,
      default: "",
    },

    isEntry: {
      // e.g. main.cpp — protected from deletion
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

// A room cannot have two files with the same name
fileSchema.index({ roomCode: 1, name: 1 }, { unique: true });

export default mongoose.model("File", fileSchema);
