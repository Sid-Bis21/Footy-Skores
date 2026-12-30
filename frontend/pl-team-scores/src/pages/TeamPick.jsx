import { PhotoIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTeam } from "../components/store";

export default function PickTeam() {
  const [plTeams, setPlTeams] = useState([]);
  const [team, setTeam] = useState("");
  const changeTeam = useTeam((state) => state.changeTeam);
  const tm = useTeam((state) => state.team);
  const navigate = useNavigate();
  useEffect(() => {
    const getTeams = async () => {
      const teams = await fetch("http://localhost:8000/return-teams");
      const teamsJsd = await teams.json();
      console.log(teamsJsd);
      setPlTeams(teamsJsd);
      setTeam(teamsJsd[0]);
    };
    getTeams();
  }, []);

  return (
    <>
      <Navbar></Navbar>
      <div className="grid grid-cols-2 w-screen mt-20 h-screen">
        {plTeams.length !== 0 ? (
          <form>
            <div className="flex flex-col p-20 items-center">
              <label
                htmlFor="tea "
                className="block text-2xl text-white font-semibold"
              >
                PL Team
              </label>

              <select
                id="team"
                name="team"
                autoComplete="team-name"
                className="font-medium text-xl mt-5 w-full rounded-md bg-white py-1.5 pr-8 pl-3"
                onChange={(e) => {
                  setTeam(plTeams.find((team) => team.name === e.target.value));
                  console.log(team.id);
                }}
              >
                {plTeams.map((team) => {
                  return (
                    <option id={team.name} value={team.name}>
                      {team.name}
                    </option>
                  );
                })}
              </select>

              <ChevronDownIcon
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-400 sm:size-4"
              />
              <button
                className="bg-violet-500 w-50 h-10 rounded-md mt-8 hover:bg-violet-700"
                onClick={(e) => {
                  e.preventDefault();
                  changeTeam(team);
                  localStorage.setItem("team", JSON.stringify(team));
                  navigate("/");
                }}
              >
                Select
              </button>
            </div>
          </form>
        ) : (
          <p className="text-2xl text-white font-bold p-20">Loading...</p>
        )}
        {team && (
          <div className="flex flex-col items-center gap-8">
            <img src={team.crest} alt="" className="w-40 h-40" />
            <p className="font-semibold text-2xl text-white">{team.tla}</p>
          </div>
        )}
      </div>
    </>
  );
}
