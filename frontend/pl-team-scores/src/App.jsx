import "./App.css";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
import PickTeam from "./pages/TeamPick";
import Login from "./pages/login";
import Register from "./pages/Register";
import Today from "./pages/TodayMatches";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/pickteam" element={<PickTeam />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/today" element={<Today />}></Route>
      </Routes>
    </>
  );
}

export default App;
