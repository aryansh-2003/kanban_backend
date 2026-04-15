import mongoose from "mongoose";

const columnSchema = new mongoose.Schema({
  boardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Board",
    required: true
  },
  title: {
    type: String,
    required: true
  },
  cards: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Card"
  }],
  position: {
    type: Number,
  }
}, { timestamps: true });



export const Column = mongoose.model("Column", columnSchema)

