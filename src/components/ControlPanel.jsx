import { useState } from "react";

const ControlPanel = ({ status, startGame, time, isAuto, toggleAuto, onRestart }) => {
    const [numPoints, setNumPoints] = useState("");
    return (
        <div className="control-panel"
            style={{
                margin: "20px auto",
                padding: "10px",
                display: "grid",
                gap: "5px",
                gridTemplateColumns: "1fr 1fr",
                width: "500px",
            }}
        >
            <p>Points: </p>
            <input
                type="number"
                value={numPoints}
                onChange={(e) => setNumPoints(e.target.value)}
                placeholder="Number of points"
            />
            <p>Time:</p>
            <p>{time}s</p>
            {(status === "stop" || status === "win" || status === "lose") && (
                <button onClick={() => startGame(Number(numPoints))}>
                    Start Game
                </button>
            )}
            {status === "running" &&
                <>
                    <button onClick={() => onRestart(Number(numPoints))}>
                        Restart
                    </button>

                    <button onClick={toggleAuto}>
                        {isAuto ? "Stop Auto" : "Auto Play"}
                    </button>
                </>
            }
        </div>
    );
}
export default ControlPanel;