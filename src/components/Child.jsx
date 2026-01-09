// child component render

import React from "react";

const Child = React.memo(function Child({ value, onClick }) {
    console.log("Child component rendered");

    return (
        <div>
            <p>Value: {value}</p>
            <button onClick={onClick} style={{ backgroundColor: "green", color: "white" }}>Increment</button>
        </div>
    );
});

export default Child;
