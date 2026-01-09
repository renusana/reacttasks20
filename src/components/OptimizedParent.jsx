// Task 13 : optmized parent import child component

import { useState, useMemo, useCallback } from "react";
import Child from "./Child";

export default function OptimizedParent() {
  const [count, setCount] = useState(0);

  const value = useMemo(() => count * 2, [count]);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h3>Maximum Optimization</h3>
      <Child value={value} onClick={increment} style={{ backgroundColor: "gray", color: "white" }} />
    </div>
  );
}
