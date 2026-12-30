import { useTeam, useUser } from "./store";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
export default function Navbar() {
  const changeTeam = useTeam((state) => state.changeTeam);
  const team = useTeam((state) => state.team);
  const navigate = useNavigate();
  const user = useUser((state) => state.user);

  console.log(user);
  if (team.name === "") {
    const tm = localStorage.getItem("team");
    console.log("hello");
    tm && changeTeam(JSON.parse(tm));
  }
  return (
    <>
      <div className="flex top-0 h-18 bg-black py-4 w-full items-center justify-between">
        <h1
          className="text-white text-3xl font-bold ml-8"
          onClick={() => {
            navigate("/");
          }}
        >
          Footy Skores
        </h1>
        <p onClick={() => {navigate("/today");}} className="flex text-white text-xl font-bold flex-1 justify-center">Today's Matches</p>
        <div className="flex justify-center items-center mr-7 gap-3">
          <div className="w-100 flex items-center justify-between gap-2">
            <p className="font-semibold" onClick={() => navigate("/today")}>
              Today
            </p>
            {!user.email ? (
              <p
                className="font-semibold text-white"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Log In
              </p>
            ) : (
              <img src={user.photoUrl} className="h-8 w-8 rounded-full"></img>
            )}
            <div
              className="flex flex-row items-center gap-2"
              onClick={() => navigate("/pickteam")}
            >
              <p className="font-semibold text-white">Team:</p>
              {team ? (
                <img
                  src={team.crest}
                  alt="team-img"
                  className="h-8 w-8 rounded-full"
                />
              ) : (
                <p>N/A</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
