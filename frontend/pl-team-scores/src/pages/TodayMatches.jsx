import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { TZDate } from "@date-fns/tz";
import { addHours, set } from "date-fns";
const setDate = (date) => {
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const ist = new TZDate(date, "Asia/Kolkata");
  const tod = new Date();
  console.log(tod.getHours());
  return `${String(ist.getHours()).padStart(2, "0")}:${String(ist.getMinutes()).padStart(2, "0")}`;
};
export default function Today() {
  const [matches, setMatches] = useState([]);
  useEffect(() => {
    const getMatches = async () => {
      const matchesTod = await fetch("http://localhost:8000/return-matches");
      const matchesTodJsd = await matchesTod.json();
      console.log(matchesTodJsd);
      console.log(matchesTodJsd.length);
      setMatches(matchesTodJsd);
    };
    getMatches();
  }, []);
  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center">
        <h1 className="font-bold text-white text-2xl mt-4">Today's Matches</h1>
        {matches.length > 0 ? (
          <div className="mt-6 w-full overflow-x-auto px-4">
            <div
              className="mx-auto grid w-max gap-x-40 gap-y-6"
              style={{
                gridTemplateColumns: `repeat(${Math.min(4, Math.ceil(matches.length / 5))}, minmax(220px, 1fr))`,
                gridTemplateRows: "repeat(5, auto)",
                gridAutoFlow: "column",
              }}
            >
            {matches.map((match) => {
              return (
                <div key={match.id} className="h-auto flex flex-col items-center font-semibold text-white">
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
          </div>
        ) : (
          <div className="text-white">No Matches Today</div>
        )}
      </div>
    </>
  );
}
