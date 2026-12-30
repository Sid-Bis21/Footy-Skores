import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useTeam } from "../components/store";
import { useState, useEffect } from "react";
import { TZDate } from "@date-fns/tz";
import { addHours, set } from "date-fns";

export default function HomePage() {
  const navigate = useNavigate();
  const team = useTeam((state) => state.team);
  const [matches, setMatches] = useState([]);
  const [playedMatches, setPlayedMatches] = useState([]);
  const [nextMatches, setNextMatches] = useState([]);
  const [onGoingMatches, setOnGoingMatches] = useState([]);
  console.log(team.name);
  const setDate = (date) => {
    const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const ist = new TZDate(date, "Asia/Kolkata");
    const tod = new Date();
    console.log(tod.getDate());
    if (ist.getDate() == tod.getDate() && ist.getMonth() == tod.getMonth())
      return `Today ${String(ist.getHours()).padStart(2, "0")}:${String(ist.getMinutes()).padStart(2, "0")}`;
    return `${dow[ist.getDay()]} ${ist.getDate()}/${ist.getMonth() + 1}  ${String(ist.getHours()).padStart(2, "0")}:${String(ist.getMinutes()).padStart(2, "0")}`;
  };
  useEffect(() => {
    const getMatches = async () => {
      console.log("called");
      if (team.id) {
        const matches = await fetch(
          `http://localhost:8000/return-matches/${team.id}`,
        );
        const matchesJsd = await matches.json();
        console.log(matchesJsd);
        setMatches(matchesJsd);
        setPlayedMatches(
          matchesJsd.filter((match) => match.status === "FINISHED"),
        );
        setNextMatches(matchesJsd.filter((match) => match.status === "TIMED"));
        console.log(matchesJsd.filter((match) => match.status === "FINISHED"));
        console.log(matchesJsd.filter((match) => match.status === "TIMED"));
      }
    };
    getMatches();
  }, [team]);
  return (
    <>
      <div className="grid h-screen grid-rows-[auto_1fr] ">
        <Navbar></Navbar>
        {!team.name ? (
          <div className="flex flex-col justify-center items-center w-full h-screen gap-8">
            <p className="font-bold text-5xl text-green-600">
              Simple App To Check Your Favourite Team's Recent Scores
            </p>
            <button
              className="text-xl bg-violet-600 text-white font-semibold w-50 h-10 py-2 rounded-lg hover:bg-violet-800 text-center"
              onClick={(e) => {
                e.preventDefault();
                navigate("/pickteam");
              }}
            >
              Pick Your Team
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 overflow-scroll">
            <div className="flex flex-col items-center mt-10">
              <h2 className=" text-white font-bold text-2xl">
                {team.name}'s Next Fixtures
              </h2>
              {nextMatches &&
                nextMatches.map((match, index) => {
                  if (index < 5)
                    return (
                      <div className="w-full h-auto flex flex-col items-center font-semibold mt-10 text-white">
                        <div className="flex flex-row w-full gap-5 items-center justify-center">
                          <div className="flex flex-col items-center justify-between">
                            <img
                              src={match.homeTeam.crest}
                              alt=""
                              className="w-20 h-20"
                            />
                            <p>{match.homeTeam.tla}</p>
                          </div>
                          <div className="flex flex-col items-center justify-center">
                            <p> VS</p>
                            <p className="self-end">{setDate(match.utcDate)}</p>
                          </div>
                          <div className="flex flex-col items-center justify-between">
                            <img
                              src={match.awayTeam.crest}
                              alt=""
                              className="w-20 h-20"
                            />
                            <p>{match.awayTeam.tla}</p>
                          </div>
                        </div>
                      </div>
                    );
                })}
            </div>
            <div className="flex flex-col items-center mt-10">
              <h2 className=" text-white font-bold text-2xl">
                {team.name}'s Past Fixtures
              </h2>
              {playedMatches.length > 0 ? (
                playedMatches.map((match, index) => {
                  if (index >= playedMatches.length - 5)
                    return (
                      <div className="w-full h-auto flex flex-col items-center font-semibold mt-10 text-white">
                        <div className="flex flex-row w-full gap-5 items-center justify-center">
                          <div className="flex flex-col items-center justify-between">
                            <img
                              src={match.homeTeam.crest}
                              alt=""
                              className="w-20 h-20"
                            />
                            <p>{match.homeTeam.tla}</p>
                          </div>
                          <div className="flex flex-col items-center justify-center text-2xl">
                            <p>
                              {match.score.fullTime.home} -{" "}
                              {match.score.fullTime.away}
                            </p>
                          </div>
                          <div className="flex flex-col items-center justify-between">
                            <img
                              src={match.awayTeam.crest}
                              alt=""
                              className="w-20 h-20"
                            />
                            <p>{match.awayTeam.tla}</p>
                          </div>
                        </div>
                      </div>
                    );
                })
              ) : (
                <div className="text-white font-bold text-2xl mt-80">
                  {playedMatches.length == 0 && nextMatches.length > 0 && (
                    <p>No Games Played Yet</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
