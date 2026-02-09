import express from "express";
import notesRouter from "./routes/notes.js";
import mongoose from "mongoose";

const app = express();
app.use(express.json());
app.use("/api/notes", notesRouter);

const PORT = Number(process.env.PORT) || 3232;
const DB = process.env.DB;

try {
  await mongoose.connect(DB);
  console.log("Connected to MongoDB");

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
  });
} catch (err) {
  console.error("Mongo connect error:", err.message);
}
