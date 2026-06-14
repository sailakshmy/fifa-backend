import axios from "axios";
import "dotenv/config";

const apiFootBallService = async (pathName, id) => {
  var config = {
    method: "get",
    url: `https://v3.football.api-sports.io/${pathName}?id=${id}`,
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

  //   return axios(config)
  //     .then(function (response) {
  //       //   console.log(JSON.stringify(response.data));
  //       return response.data;
  //     })
  // catch(function (error) {
  //   console.log(error);
  // });
};

export default apiFootBallService;
