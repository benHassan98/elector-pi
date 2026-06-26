import "reflect-metadata";
import express from "express";

import { authenticate } from "./utils/utils.ts";
import { homeRouter } from "./routes/home.route.ts";
import { AppDataSource } from "./config/data-source.ts";
import { projectRouter } from "./routes/project.route.ts";
import { taskRouter } from "./routes/task.route.ts";
try {
  await AppDataSource.initialize();
  console.log("DB CONNECTION IS WORKING");
} catch (e) {
  console.error(e);
  process.exit(-1);
}

const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(authenticate);


app.use("/project", projectRouter);
app.use("/task", taskRouter);
app.use("/", homeRouter);

app.listen(PORT, () => console.log(`SERVER IS RUNNING ON PORT: ${PORT}`));
