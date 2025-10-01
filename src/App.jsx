import "./App.css";
import Mood from "./components/Mood.jsx";

function App() {
  return (
    <>
      <h1>What's your mood today ?</h1>
      <h2>So I can suggest a video game for you</h2>
      <div className="card">
        <Mood mood="happy" /> <Mood mood="sad" /> <Mood mood="angry" />
      </div>
    </>
  );
}

export default App;
