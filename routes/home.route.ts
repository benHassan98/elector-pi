import { Router } from "express"
import { signin, signup } from "../controllers/home.controller.ts";

const homeRouter = Router();

homeRouter.post("/sign-up", signup);
homeRouter.post("/sign-in", signin);
homeRouter.get("/health", (_, res) => res.status(200).json({ Status: "UP" }));

export { homeRouter };
