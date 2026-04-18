const Point = ({ point, onClick }) => {
    return (
        <div
            onClick={() => onClick(point)}
            className={`point ${point.status}`}
            style={{
                left: point.x,
                top: point.y,
            }}
        >
            {point.id}
        </div>
    )
}

export default Point;