import { LogicGame } from "./hooks/logicGame";
import GameBoard from "./components/GameBoard";
import ControlPanel from "./components/ControlPanel";
import './App.css'

function App() {
  const { points, status, isAuto, currentPoint, time, startGame, handleClick, toggleAuto, onRestart } = LogicGame();
  return (
    <div className="App">
      {(status === "running" || status === "stop") &&
        <h2>LET'S PLAY!</h2>}
      {status === "win" &&
        <h2
          style={{ color: "green" }}
        >ALL CLEARED</h2>}
      {status === "lose" &&
        <h2
          style={{ color: "red" }}
        >GAME OVER! YOU LOSE!</h2>}
      <ControlPanel
        status={status}
        isAuto={isAuto}
        startGame={startGame}
        time={time}
        toggleAuto={toggleAuto}
        onRestart={onRestart}
      />

      <GameBoard
        points={points} onClick={handleClick} />
      <p
        style={{
          fontSize: "14px",
          textAlign: "center",
        }}
      >Next: {currentPoint}</p>
    </div>
  )
}

export default App
