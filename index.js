import express from "express";
import "dotenv/config";
import apiFootballRouter from "./routes/apiFootballRoutes.js";

const app = express();

app.use(express.json());

app.use("/2026", apiFootballRouter);

app.listen(process.env.PORT, () => {
  console.log(
    `FIFA Backend server is up and running in PORT - ${process.env.PORT}`,
  );
});
