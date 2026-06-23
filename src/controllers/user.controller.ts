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
  const user: User = req.body;

  users.push(user);

  res.status(201).json(user);
};
