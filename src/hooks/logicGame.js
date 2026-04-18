import { useEffect, useState, useRef } from "react";

export const LogicGame = () => {
    const [points, setPoints] = useState([]);
    const [currentPoint, setCurrent] = useState(1);
    const [status, setStatus] = useState("stop");
    const [isAuto, setIsAuto] = useState(false);
    const intervalRef = useRef(null);
    const [time, setTime] = useState(0.0);

    const generatePoints = (n) => {

        return Array.from({ length: n }, (_, i) => ({
            id: i + 1,
            x: Math.random() * 400,
            y: Math.random() * 400,
            status: "idle",
        }));
    };

    const startGame = (n) => {
        setPoints(generatePoints(n));
        setCurrent(1);
        setStatus("running");
        setTime(0);
    };

    const handleClick = (point) => {
        if (status !== "running" || isAuto) return;

        if (point.id === currentPoint) {
            setPoints(prev =>
                prev.map(p =>
                    p.id === point.id ? { ...p, status: "done" } : p)
            )

            if (currentPoint === points.length) {
                setStatus("win");
            } else {
                setCurrent(prev => prev + 1);
            }

        } else {
            setStatus("lose");
        }
    };

    const onRestart = (n) => {
        setPoints(generatePoints(n));
        setCurrent(1);
        setTime(0);
        stopAuto();
    }

    const startAuto = () => {
        if (status !== "running" || intervalRef.current) return;

        setIsAuto(true);

        intervalRef.current = setInterval(() => {
            setPoints(prev => {
                const next = prev.find(p => p.status === "idle");

                if (!next) {
                    clearInterval(intervalRef.current);
                    setStatus("win");
                    stopAuto();
                    return prev;
                }

                return prev.map(p =>
                    p.id === next.id ? { ...p, status: "done" } : p
                );
            });

            setCurrent(prev => prev + 1);
        }, 1000);
    };

    const stopAuto = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsAuto(false);
    };

    const toggleAuto = () => {
        isAuto ? stopAuto() : startAuto();
    };

    useEffect(() => {
        if (status !== "running") return;

        const interval = setInterval(() => {
            setTime(prev => parseFloat((prev + 0.1).toFixed(1)));
        }, 100);

        return () => clearInterval(interval);
    }, [status]);

    return {
        points,
        status,
        time,
        isAuto,
        currentPoint,
        startGame,
        handleClick,
        toggleAuto,
        onRestart
    };

}