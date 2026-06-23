import express from "express";
import cors from "cors";

import userRoutes from "./routes/user.routes.ts";
import logger from "./middlewares/logger.ts";

const app = express();

// ✅ Глобальные middleware
app.use(cors()); // разрешает запросы с других доменов
app.use(express.json()); // позволяет читать JSON в req.body
app.use(logger); // логирует запросы

// ✅ Маршруты
app.use("/api/users", userRoutes);

// ✅ Тестовый маршрут
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

export default app;
