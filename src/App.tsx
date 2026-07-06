import { useState } from "react";

function App() {
  const [count, setCount] = useState<number>(0);

  // ✅ Functional Update
  const incrementByThreeFunctional = (): void => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  // ❌ Direct Update
  const incrementByThreeDirect = (): void => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const reset = (): void => {
    setCount(0);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>React Counter</h1>

      <h2>Count: {count}</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={incrementByThreeFunctional}>
          Functional +3
        </button>

        <button onClick={incrementByThreeDirect}>
          Direct +3
        </button>

        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;