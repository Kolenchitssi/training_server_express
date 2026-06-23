import { Router } from "express";
import { getUsers, createUser } from "../controllers/user.controller.ts";

const router = Router();

// Получить список пользователей
router.get("/", getUsers);

// Создать пользователя
router.post("/", createUser);

export default router;
