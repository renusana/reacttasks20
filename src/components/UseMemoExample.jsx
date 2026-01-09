// Task 6: usememo to set calculation

import { useMemo, useState } from "react";

function expensiveCalculation(num) {
    console.log("Expensive calculation running...");
    let result = 0;
    for (let i = 0; i < 10000000; i++) {
        result += num;
    }
    return result;
}
// Task 7: usememo with dependency array [number]
export default function UseMemoExample() {
    const [number, setNumber] = useState(1);
    const [count, setCount] = useState(0);

    const result = useMemo(() => expensiveCalculation(number), [number]);

    return (
        <div>
            <h3>useMemo Example</h3>
            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(Number(e.target.value))}
            />
            <p>Result: {result}</p>
            <button onClick={() => setCount(count + 1)} style={{ backgroundColor: "orange", color: "white" }}>Re-render</button>
        </div>
    );
}
