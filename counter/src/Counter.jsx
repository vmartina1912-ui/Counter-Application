import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-card">
      <h1>Counter Application</h1>

      <div className="count-display">{count}</div>

      {count === 0 && (
        <p className="limit-message">Minimum limit reached</p>
      )}

      <div className="button-group">
        <button
          className="btn decrement"
          onClick={handleDecrement}
          disabled={count === 0}
        >
          Decrement
        </button>

        <button className="btn reset" onClick={handleReset}>
          Reset
        </button>

        <button className="btn increment" onClick={handleIncrement}>
          Increment
        </button>
      </div>
    </div>
  );
}

export default Counter;