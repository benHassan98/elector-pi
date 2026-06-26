import { Router } from "express"
import { create, deleteById, getById, update, getByUserId } from "../controllers/project.controller.ts";

const projectRouter = Router();

projectRouter.post("/", create);
projectRouter.put("/", update);
projectRouter.delete("/", deleteById);
projectRouter.get("/user", getByUserId);
projectRouter.get("/:id", getById);

export { projectRouter };

