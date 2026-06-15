import express from "express";
import apiFootBallService from "../services/apiFootballService.js";
import NodeCache from "@cacheable/node-cache";

const apiFootballRouter = express.Router();
const apiFootballCache = new NodeCache({ stdTTL: 86460 });

apiFootballRouter.get("/leagues", async (req, res) => {
  const { id, season } = req.query;
  if (id && season) {
    const cachedResponseForIdAndSeason = apiFootballCache.get(
      `${id}-${season}`,
    );
    if (!cachedResponseForIdAndSeason) {
      const resp = await apiFootBallService("leagues", id, season);
      console.log("resp", resp);
      apiFootballCache.set(`${id}-${season}`, resp);
      res.status(200).json({
        message: `apiFootball GET leagues route is working for league id ${id} and season ${season}`,
        data: resp.response,
        total: resp.results,
      });
    } else {
      res.status(200).json({
        message:
          "apiFootball GET route is fetching results from server cache for current world cup",
        data: cachedResponseForIdAndSeason.response,
        total: cachedResponseForIdAndSeason.results,
      });
    }
  } else if (!id && season) {
    const cachedResponseForSeason = apiFootballCache.get(`${season}`);
    if (!cachedResponseForSeason) {
      const resp = await apiFootBallService("leagues", undefined, season);
      console.log("resp", resp);
      apiFootballCache.set(`${season}`, resp);
      res.status(200).json({
        message: `apiFootball GET leagues route is working for season ${season}`,
        data: resp.response,
        total: resp.results,
      });
    } else {
      res.status(200).json({
        message: `apiFootball GET route is fetching results from server cache for season ${season}`,
        data: cachedResponseForSeason.response,
        total: cachedResponseForSeason.results,
      });
    }
  } else if (id && !season) {
    const cachedResponseForId = apiFootballCache.get(`${id}`);
    if (!cachedResponseForId) {
      const resp = await apiFootBallService("leagues", id, undefined);
      console.log("resp", resp);
      apiFootballCache.set(`${id}`, resp);
      res.status(200).json({
        message: `apiFootball GET leagues route is working for league Id ${id}`,
        data: resp.response,
        total: resp.results,
      });
    } else {
      res.status(200).json({
        message: `apiFootball GET route is fetching results from server cache for league id ${id}`,
        data: cachedResponseForSeason.response,
        total: cachedResponseForSeason.results,
      });
    }
  }
});

export default apiFootballRouter;
