// To render all the task components

import MemoComponent from "./components/MemoComponent";
import MemoWithProps from "./components/MemoWithProps";
import UseMemoExample from "./components/UseMemoExample";
import UseCallbackExample from "./components/UseCallbackExample";
import OptimizedParent from "./components/OptimizedParent";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>React Performance Optimization Task</h2>

      <MemoComponent />
      <hr />
      <MemoWithProps />
      <hr />
      <UseMemoExample />
      <hr />
      <UseCallbackExample />
      <hr />
      <OptimizedParent />
    </div>
  );
}
