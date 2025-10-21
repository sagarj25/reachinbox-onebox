import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";

import { startImap } from "./src/services/imapService.js";

// 1️⃣ Load environment variables first
dotenv.config();

// 2️⃣ Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// 3️⃣ Middleware
app.use(cors());
app.use(express.json());

// 4️⃣ Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("ReachInbox Backend is running 🚀");
});

// 5️⃣ Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  // 6️⃣ Start IMAP listener after server is running
  startImap("yourtestemail@gmail.com", "your-app-password", (email) => {
    console.log("📨 Email Subject:", email.subject);
  });
});
