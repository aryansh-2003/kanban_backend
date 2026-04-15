import mongoose, { Schema } from "mongoose";

const workspaceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    unique: true,
    required: true
  },
  owner:{
     type: mongoose.Schema.Types.ObjectId,
     ref: "User",
  },
  members: [{
    userId:{
        type: mongoose.Types.ObjectId,
        ref: "User"
    }
  }]
}, { timestamps: { createdAt: true, updatedAt: false } });

export const Workspace = mongoose.model("Workspace",workspaceSchema)
