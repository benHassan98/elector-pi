import type { Request, Response } from "express";
import { type JwtPayload } from 'jsonwebtoken';
import { CreateProjectSchema } from "../dtos/createProject.dto.ts";
import { AppDataSource } from "../config/data-source.ts";
import { UpdateProjectSchema } from "../dtos/updateProject.dto.ts";

export async function create(req: Request, res: Response) {
  const project = CreateProjectSchema.safeParse(req.body);
  if (!project.success) {
    return res.status(400).json({ message: project.error.issues });
  }
  const email = (req.user as JwtPayload).email;
  const userId = await AppDataSource.manager.query("SELECT id FROM users WHERE email = $1", [email]);
  const result = await AppDataSource
    .manager
    .query("INSERT INTO projects (title, description, status, user_id) VALUES ($1, $2, $3, $4) RETURNING id", [
      project.data.title, project.data.description, project.data.status, userId[0].id]);

  res.status(200).json({ projectId: result[0].id });
}
export async function getByUserId(req: Request, res: Response) {
  const email = (req.user as JwtPayload).email;
  const userId = await AppDataSource.manager.query("SELECT id FROM users WHERE email = $1", [email]);
  const result = await AppDataSource
    .manager
    .query("SELECT * FROM projects WHERE user_id = $1", [userId[0].id]);

  res.status(200).json({ projects: result });
}
export async function getById(req: Request, res: Response) {
  let id = 0;
  try {
    id = Number.parseInt(req.params["id"] as string);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invaild Id" });
  }
  const result = await AppDataSource
    .manager
    .query("SELECT * FROM projects WHERE id = $1", [id]);

  res.status(200).json({ project: result[0] });
}
export async function update(req: Request, res: Response) {
  const project = UpdateProjectSchema.safeParse(req.body);
  if (!project.success) {
    return res.status(400).json({ message: project.error.issues });
  }
  const result = await AppDataSource
    .manager
    .query("UPDATE projects SET title = COALESCE($1, title), description = COALESCE($2, description), status = COALESCE($3, status) WHERE id = $4 RETURNING *", [
      project.data?.title, project.data?.description, project.data?.status, project.data.id]);

  res.status(200).json({ project: result[0] });
}
export async function deleteById(req: Request, res: Response) {
  let id = 0;
  try {
    id = Number.parseInt(req.body.id as string);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invaild Id" });
  }
  const [result,] = await AppDataSource
    .manager
    .query("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);

  res.status(200).json({ project: result[0] });
}


