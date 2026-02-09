import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Note = mongoose.model("Note", noteSchema);
