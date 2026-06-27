import http from "http";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
require("dotenv").config();
import igdb from "./src/services/igdb.js";

const app = express();

app.use(cors());

const allowCrossDomain = (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
};

app.use(allowCrossDomain);

app.get("/", (request, response) => {
  response.send("<h1>Hello World!</h1>");
});

app.get("/api/games", (request, response) => {
  response.json(igdb.getGames());
});


const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
