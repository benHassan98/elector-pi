import type { Request, Response } from "express";
import { CreateTaskSchema } from "../dtos/createTask.dto.ts";
import { AppDataSource } from "../config/data-source.ts";
import { UpdateTaskSchema } from "../dtos/updateTask.dto.ts";

export async function create(req: Request, res: Response) {
  const task = CreateTaskSchema.safeParse(req.body);
  if (!task.success) {
    return res.status(400).json({ message: task.error.issues });
  }
  const projectId = await AppDataSource.manager.query("SELECT id FROM projects WHERE id = $1", [task.data.projectId]);
  if (!projectId.length) {
    return res.status(400).json({ message: "Project Doesn't exist" });
  }
  const result = await AppDataSource
    .manager
    .query("INSERT INTO tasks (title, description, status, priority, project_id, due_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id", [
      task.data.title, task.data.description, task.data.status, task.data.priority, task.data.projectId, task.data.dueDate]);

  res.status(200).json({ taskId: result[0].id });
}
export async function getByProjectId(req: Request, res: Response) {
  let projectId = 0;
  try {
    projectId = Number.parseInt(req.params["projectId"] as string);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: " Please send a valid project Id" });
  }
  const result = await AppDataSource.manager.query("SELECT * FROM tasks WHERE project_id = $1", [projectId]);

  res.status(200).json({ tasks: result });
}
export async function getById(req: Request, res: Response) {
  let taskId = 0;
  try {
    taskId = Number.parseInt(req.params["id"] as string);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: " Please send a valid Task Id" });
  }
  const result = await AppDataSource.manager.query("SELECT * FROM tasks WHERE id = $1", [taskId]);

  res.status(200).json({ task: result[0] });
}
export async function getByStatusOrPriority(req: Request, res: Response) {
  const { status, priority } = req.query;
  const result = await AppDataSource.manager.query("SELECT * FROM tasks WHERE status = $1 OR priority = $2",
    [status, priority]);

  res.status(200).json({ tasks: result });
}
export async function update(req: Request, res: Response) {
  const task = UpdateTaskSchema.safeParse(req.body);
  if (!task.success) {
    return res.status(400).json({ message: task.error.issues });
  }
  const result = await AppDataSource
    .manager
    .query("UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description), status = COALESCE($3, status), priority = COALESCE($4, priority), due_date = COALESCE($5, due_date) WHERE id = $6 RETURNING *", [
      task.data?.title, task.data?.description, task.data?.status, task.data?.priority, task.data?.dueDate, task.data.id]);

  res.status(200).json({ task: result[0] });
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
    .query("DELETE FROM tasks WHERE id = $1 RETURNING *", [id]);

  res.status(200).json({ task: result[0] });
}

