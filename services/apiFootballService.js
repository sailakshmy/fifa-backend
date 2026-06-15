import axios from "axios";
import "dotenv/config";

const apiFootBallService = async (pathName, id, season) => {
  const baseUrl = `https://v3.football.api-sports.io/${pathName}`;
  let url = baseUrl;
  if (id && season) {
    url = `${baseUrl}?id=${id}&season=${season}`;
  } else if (!id && season) {
    url = `${baseUrl}?season=${season}`;
  } else if (id && !season) {
    url = `${baseUrl}?id=${id}`;
  }
  var config = {
    method: "get",
    url,
    headers: {
      "x-apisports-key": process.env.API_FOOTBALL_KEY,
    },
  };
  try {
    const apiFootballRes = await axios(config);
    const apiFootballData = await apiFootballRes.data;
    return apiFootballData;
  } catch (e) {
    console.log("Error in apiFootballService", e);
  }
};

export default apiFootBallService;
