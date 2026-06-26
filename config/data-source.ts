import { DataSource } from "typeorm";

const DB_HOST = process.env.DB_HOST as string;
const DB_PORT = process.env.DB_PORT as string;
const DB_USERNAME = process.env.DB_USERNAME as string;
const DB_PASSWORD = process.env.DB_PASSWORD as string;
const DB_DATABASE = process.env.DB_DATABASE as string;

export const AppDataSource = new DataSource({
  type: "postgres",
  host: DB_HOST,
  port: Number.parseInt(DB_PORT),
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB_DATABASE,
});
