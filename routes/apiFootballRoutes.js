import express from "express";

const apiFootballRouter = express.Router();

apiFootballRouter.get("/", (req, res) => {
  res.status(200).json({ message: "apiFootball GET route is working" });
});

export default apiFootballRouter;
