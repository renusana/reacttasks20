// Task 8: use Callback functions

// Task 9: usecallback with dependencies
// useCallback(() => {
// setCount(count + 1);
// }, [count]);

import { useCallback, useState } from "react";
import React from "react";

const Button = React.memo(({ onClick }) => {
    console.log("Button Rendered");
    return <button onClick={onClick} style={{ backgroundColor: "green", color: "white" }}>Increment</button>;
});

export default function UseCallbackExample() {
    const [count, setCount] = useState(0);

    // Task 10: avoid inline functions
    const increment = useCallback(() => {
        setCount((prev) => prev + 1);
    }, []);

    return (
        <div>
            <h3>useCallback Example</h3>
            <p>Count: {count}</p>
            <Button onClick={increment} style={{ backgroundColor: "green", color: "white" }} />
        </div>
    );
}
