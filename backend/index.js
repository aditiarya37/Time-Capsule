import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import capsuleRoutes from "./routes/capsule.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/capsule", capsuleRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "If I Disappear API running 🕰️" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🕰️  Server running on port ${PORT}`);
});
