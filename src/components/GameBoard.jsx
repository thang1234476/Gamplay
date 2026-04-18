import Point from './Point';

const GameBoard = ({ points, onClick }) => {
    return (
        <div className="game-board"
            style={{
                position: 'relative',
                width: "500px",
                height: "500px",
                border: "1px solid black",
                margin: "20px auto"
            }}
        >
            {points.map((point) => (
                <Point
                    key={point.id}
                    point={point}
                    onClick={onClick}
                />
            ))}
        </div>
    );
}

export default GameBoard;