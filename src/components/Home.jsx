import { useEffect, useState } from "react";

export default function Home({ bootcamp }) {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const handleClick = () => {
        setCount(count + 1)
    }
    useEffect(() => {
        if (count === 0) return;
        if (count % 15 === 0) {
            alert("FizzBuzz");
        } else if (count % 5 === 0) {
            alert("Buzz");
        } else if (count % 3 === 0) {
            alert("Fizz");
        }
    }, [count]);

    return (
        <div className="mt-3">
            <p>{count}</p>
            <h2>Welcome to {bootcamp}. It is {time}</h2>
            <button onClick={handleClick}> Clicky Game</button>
        </div>
    );
}