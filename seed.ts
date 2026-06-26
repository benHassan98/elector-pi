import { AppDataSource } from "./config/data-source.ts";
import { faker } from "@faker-js/faker";
try {
  await AppDataSource.initialize();
  console.log("DB CONNECTION IS WORKING");
} catch (e) {
  console.error(e);
  process.exit(-1);
}
const users = [];
const projects = [];
const projectStatus = ["ACTIVE", "DONE"];
const taskStatus = ["PENDING", "IN_PROGRESS", "DONE"];
const priorityStatus = ["LOW", "MID", "HIGH"];

for (let i = 0; i < 10; i++) {
  const result = await AppDataSource.manager.query("INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id", [
    faker.person.fullName(), faker.internet.email(), "password", "MEMBER"
  ]);
  users.push(result[0].id);
}

for (let i = 0; i < 10; i++) {
  const result = await AppDataSource
    .manager
    .query("INSERT INTO projects (title, description, status, user_id) VALUES ($1, $2, $3, $4) RETURNING id", [
      faker.book.title(), faker.company.catchPhraseAdjective(), projectStatus[i % 2], users[i]]);
  projects.push(result[0].id);
}

for (let i = 0; i < 10; i++) {
  const result = await AppDataSource
    .manager
    .query("INSERT INTO tasks (title, description, status, priority, project_id, due_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id", [
      faker.book.title(), faker.company.catchPhraseAdjective(), taskStatus[i % 3], priorityStatus[i % 3], projects[i], "2026/06"]);
}

process.exit(0);


