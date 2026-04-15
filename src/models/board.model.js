import mongoose from "mongoose";

const boardSchema = new mongoose.Schema({
  workspaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Workspace",
    required: true
  },
  title: {
    type: String,
    required: true
  },
  column: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Column"
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

export const Board = mongoose.model("Board",boardSchema)
