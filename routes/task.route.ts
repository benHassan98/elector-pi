import { Router } from "express"
import { create, update, deleteById, getById, getByProjectId, getByStatusOrPriority } from "../controllers/task.controller.ts";

const taskRouter = Router();

taskRouter.post("/", create);
taskRouter.put("/", update);
taskRouter.delete("/", deleteById);
taskRouter.get("/", getByStatusOrPriority);
taskRouter.get("/project/:projectId", getByProjectId);
taskRouter.get("/:id", getById);


export { taskRouter };


