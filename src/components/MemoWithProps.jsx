// Task 5: React memo with props - child does not re render when value is unchange

import React, { useState } from "react";

const Child = React.memo(({ value }) => {
    console.log("Child Rendered");
    return <p>Value: {value}</p>;
});

export default function MemoWithProps() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h3>React.memo with Props</h3>
            <Child value={10} />
            <button onClick={() => setCount(count + 1)} style={{ backgroundColor: "gray", color: "white" }}>Re-render</button>
        </div>
    );
}
