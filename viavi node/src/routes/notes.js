import { Router } from "express";
import { Note } from "../models/Note.js";

const router = Router();

router.post("/", async (req, res) => {
  const note = await Note.create(req.body);
  res.status(201).json(note);
});

router.get("/", async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

router.get("/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Not found" });
  res.json(note);
});

router.delete("/:id", async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

router.post("/bulk", async (req, res) => {
  const notes = req.body;
  try {
    const docs = await Note.insertMany(notes, { ordered: false });

    return res.status(201).json({
      inserted: docs.length,
      data: docs,
    });
  } catch (err) {
    return res.status(400).json({
      message: "Bulk insert failed (some items may be invalid).",
      error: err.message,
    });
  }
});
export default router;
