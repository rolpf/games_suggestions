import apicalypse from "apicalypse";
let clientId = import.meta.env.VITE_IGDB_CLIENT_ID;
let accessToken = import.meta.env.VITE_IGDB_ACCESS_TOKEN;
let token = `Bearer ${accessToken}`;
console.log(accessToken);

const requestOptions = {
  queryMethod: "url",
  method: "post",
  baseURL: "https://api.igdb.com/v4",
  headers: {
    Accept: "application/json",
    Authorization: token,
    "Client-ID": clientId,
  },
  responseType: "json",
  timeout: 1000,
};

const getGame = async (game) => {
  const response = await apicalypse(requestOptions)
    .fields(["id", "slug", "name", "genres", "tags", "artwork"])
    .request("https://api.igdb.com/v4/games");

  // console.log(response.data);
};

export default { getGame };
