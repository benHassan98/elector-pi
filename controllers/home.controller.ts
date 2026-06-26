import type { Request, Response } from "express";
import { CreateUserSchema } from "../dtos/createUser.dto.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source.ts";

const SALT = process.env.SALT as string;
const SECRET = process.env.SECRET as string;

export async function signup(req: Request, res: Response) {
  const user = CreateUserSchema.safeParse(req.body);
  if (!user.success) {
    return res.status(400).json({ message: user.error.issues });
  }
  const emailExists = await AppDataSource.manager.query("SELECT email FROM users WHERE email = $1", [user.data.email]);
  if (emailExists.length) {
    return res.status(400).json({ message: "User Exists" });
  }
  const userObj = {
    ...user.data,
    password: bcrypt.hashSync(user.data.password, Number.parseInt(SALT))
  };
  const result = await AppDataSource.manager.query("INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id", [
    userObj.name, userObj.email, userObj.password, userObj.role
  ]);

  res.status(200).json({ userId: result[0].id });
}
export async function signin(req: Request, res: Response) {
  const { email, password }: {
    email?: string;
    password?: string;
  } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Please Provide email and password" });
  }
  const result = await AppDataSource.manager.query("SELECT email, password FROM users WHERE email = $1", [email]);
  if (result.length === 0) {
    return res.status(404).json({ message: "No User Exists" });
  }
  if (!bcrypt.compareSync(password, result[0].password)) {
    return res.status(400).json({ message: "Email/Password is invalid" });
  }
  const accessToken = jwt.sign({
    email
  }, SECRET);

  return res.status(200).json({ accessToken });
}
