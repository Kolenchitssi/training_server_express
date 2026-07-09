import { Request, Response } from "express";

interface User {
  id: number;
  name: string;
  email: string;
}

let users: User[] = [
  { id: 1, name: "John Doe", email: "john.doe@example.com" },
];

// Получить всех пользователей
export const getUsers = (req: Request, res: Response) => {
  res.json(users);
};

// Создать нового пользователя
export const createUser = (req: Request, res: Response) => {
  const { id, name, email } = req.body as Partial<User>;
  const errors: string[] = [];

  if (id === undefined) {
    errors.push("Поле id обязательно.");
  }

  if (name === undefined || (typeof name === "string" && name.trim() === "")) {
    errors.push("Поле name обязательно.");
  }

  if (
    email === undefined ||
    (typeof email === "string" && email.trim() === "")
  ) {
    errors.push("Поле email обязательно.");
  }

  if (id !== undefined && typeof id !== "number") {
    errors.push("Поле id должно быть числом.");
  }

  if (name !== undefined && typeof name !== "string") {
    errors.push("Поле name должно быть строкой.");
  }

  if (email !== undefined && typeof email !== "string") {
    errors.push("Поле email должно быть строкой.");
  }

  if (typeof name === "string" && name.trim().length < 5) {
    errors.push("Имя должно быть не менее 5 символов.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (typeof email === "string" && !emailRegex.test(email.trim())) {
    errors.push("Поле email должно соответствовать формату электронной почты.");
  }

  if (
    typeof id === "number" &&
    users.some((existingUser) => existingUser.id === id)
  ) {
    errors.push("Пользователь с таким id уже существует.");
  }

  if (
    typeof name === "string" &&
    users.some(
      (existingUser) =>
        existingUser.name.toLowerCase() === name.trim().toLowerCase(),
    )
  ) {
    errors.push("Пользователь с таким именем уже существует.");
  }

  if (
    typeof email === "string" &&
    users.some(
      (existingUser) =>
        existingUser.email.toLowerCase() === email.trim().toLowerCase(),
    )
  ) {
    errors.push("Пользователь с таким email уже существует.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: "Ошибка валидации данных пользователя.",
      errors,
    });
  }

  const user: User = {
    id: id as number,
    name: name!.trim(),
    email: email!.trim(),
  };

  users.push(user);

  res.status(201).json(user);
};
