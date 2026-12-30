const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const { createClient } = require("redis");
const { isTomorrow } = require("date-fns");
const client = createClient();

const connect = async () => {
  client.on("error", (err) => console.log("Redis Client Error", err));

  await client.connect();
};

const test = async () => {
  await client.set("key", "random");
  const value = await client.get("key");
  console.log(value);
};
connect();
test();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.listen(8000, () => {
  console.log("Listening on Port 8000");
});
app.get("/return-matches", async (req, res) => {
    const matches = await fetch("https://api.football-data.org/v4/competitions/PL/matches/?status=SCHEDULED&IN_PLAY",
    {
      headers: {
        "X-Auth-Token": process.env.FD_API_KEY,
      },
    },
  );
  
  const plMatchesObj = await matches.json();
  const plMatches = plMatchesObj.matches;
  const today = new Date();
  const date = today.getDate();
  const month = today.getMonth();
  console.log(typeof plMatches);
  const matchesToday = plMatches.filter((match) => {
    const matchDay = new Date(match.utcDate);
    if (matchDay.getDate() == date && matchDay.getMonth() == month)
      return match;
    else if (isTomorrow(matchDay) && matchDay.getHours() < 3) return match;
  });
  console.log(matchesToday);

  res.send(matchesToday);
});
app.get("/return-teams", async (req, res) => {
  const val = await client.hGet("teamData", "data");
  if (val) {
    const data = await JSON.parse(val);
    res.send(data);
  }
  const teams = await fetch(
    "https://api.football-data.org/v4/competitions/PL/teams",
    {
      headers: {
        "X-Auth-Token": process.env.FD_API_KEY,
      },
    },
  );
  const plTeams = await teams.json();

  const teamNames = plTeams.teams.map((team) => {
    return {
      name: team.name,
      crest: team.crest,
      tla: team.tla,
      id: team.id,
    };
  });
  await client.hSet("teamData", {
    data: JSON.stringify(teamNames),
    time: Date.now(),
  });
  res.send(teamNames);
});

app.get("/return-matches/:id", async (req, res) => {
  console.log("hit");
  /*const cachedApiData = await client.hGetAll("apiCall");
  if (cachedApiData && Date.now() - Number(cachedApiData.time) > 600) {
    const val = JSON.parse(cachedApiData.data);
    console.log(val);
    console.log(cachedApiData.time, Date.now());
    res.send(val);
  }*/
  console.log(req.params.id);
  const matches = await fetch(
    `https://api.football-data.org/v4/teams/${
      req.params.id
    }/matches?dateFrom=2026-07-01&dateTo=2027-07-01`,
    {
      headers: {
        "X-Auth-Token": process.env.FD_API_KEY,
      },
    },
  );
  const plMatches = await matches.json();
  //console.log(plMatches.matches);
  const data = JSON.stringify(plMatches.matches);
  await client.hSet("apiCall", { data: data, time: Date.now() });
  const value = await client.hGet("apiCall", "data");
  const val = await JSON.parse(value);
  //console.log(val);
  res.send(plMatches.matches);
});
