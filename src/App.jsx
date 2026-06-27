import { useState } from "react";
import "./App.css";
import Game from "./components/Game.jsx";
import MoodList from "./components/MoodList.jsx";
import igdbService from "./services/igdb";

function App() {
  const [game, setGame] = useState(null);

  const getGame = async (game) => {
    igdbService.getGame(game);
  };

  return (
    <>
      <h1>What's your mood today ?</h1>
      <h2>so I can suggest a video game for you</h2>
      <div className="card"></div>
      <MoodList />
      <Game />
      <button onClick={getGame}>yes</button>
    </>
  );
}

export default App;
