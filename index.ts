import "reflect-metadata";
import express from "express";
process.loadEnvFile();


const PORT = process.env.PORT;

const app = express();
app.use(express.json());




app.listen(PORT, () => console.log(`...SERVER IS RUNNING ON PORT: ${PORT}`));
