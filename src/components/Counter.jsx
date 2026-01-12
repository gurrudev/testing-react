import { useState } from "react";

const Counter = ({ initialCount}) => {
    const [count, setCount] = useState(initialCount);
    const increment = () => {
        setCount(count + 1);
    };
    const decrement = () => {
        setCount(count - 1);
    };
    const reset = () => {
        setCount(0);
    };
    const switchSigns = () => {
        setCount(count * -1);
    };
    return (
        <>
            <div
                className="count"
                style={{ fontSize: "2rem", fontWeight: "bold", margin: "2rem" }}
                
            >
                Count is <span data-testid="count">{count}</span>
            </div>
            <div
                style={{
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "center",
                }}
            >
                <button
                    onClick={increment}
                    style={{
                        padding: "0.5rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    Increment
                </button>
                <button
                    onClick={decrement}
                    style={{
                        padding: "0.5rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    Decrement
                </button>
                <button
                    onClick={reset}
                    style={{
                        padding: "0.5rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    Reset
                </button>
                <button
                    onClick={switchSigns}
                    style={{
                        padding: "0.5rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    Switch Signs
                </button>
            </div>
        </>
    );
};

export default Counter;
