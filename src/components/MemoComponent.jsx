// Task 1: Intro of performance optimization in react

// In large applications, frequent re-renders and unnecessary computations can slow down performance. React provides built-in hooks and techniques to 
// optimize performance.

// Using tools like React.memo, useMemo, and useCallback, we can prevent unnecessary computations and re-renders, making applications faster and more efficient.

// Task 2: I have already install react dev tools in chrome web store
// used for component inspection and profiling.

// Task 4: React memo Basic usage (Memo component)

import React from "react";

const MemoComponent = React.memo(() => {
    console.log("Memo Component Rendered");
    return <h3>React.memo Basic Example</h3>;
});

export default MemoComponent;
