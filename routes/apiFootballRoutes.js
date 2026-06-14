import express from "express";
import apiFootBallService from "../services/apiFootballService.js";
import NodeCache from "@cacheable/node-cache";

const apiFootballRouter = express.Router();
const apiFootballCache = new NodeCache({ stdTTL: 86460 });

apiFootballRouter.get("/leagues", async (req, res) => {
  const { id } = req.query;
  if (!id) res.status(400).json({ message: "Missing id params" });
  const cachedResponseForId = apiFootballCache.get(id);
  if (!cachedResponseForId) {
    const resp = await apiFootBallService("leagues", id);
    console.log("resp", resp);
    apiFootballCache.set(id, resp);
    res.status(200).json({
      message: "apiFootball GET leagues route is working",
      data: resp.response,
      total: resp.results,
    });
  } else {
    res.status(200).json({
      message: "apiFootball GET route is fetching results from server cache",
      data: cachedResponseForId.response,
      total: cachedResponseForId.results,
    });
  }
});

export default apiFootballRouter;
