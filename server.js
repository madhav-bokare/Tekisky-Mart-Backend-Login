import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import loginConnectDB from "./MongoDB/loginConnect.js";
import authRoutes from "./routes/login.js";

dotenv.config();
const app = express();

// ===== Middleware =====
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true, limit: "5mb" }));

// ✅ FIXED CORS (PRODUCTION READY)
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://tekisky-mart-zoty.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ===== Routes =====
app.use("/api", authRoutes);

// Optional GET routes
app.get("/api/login", (req, res) => {
  res.send("Use POST /api/login");
});

app.get("/api/signup", (req, res) => {
  res.send("Use POST /api/signup");
});

// ===== Start server AFTER DB connection =====
const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await loginConnectDB();
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error("Server failed to start:", err.message);
  }
};

startServer();
