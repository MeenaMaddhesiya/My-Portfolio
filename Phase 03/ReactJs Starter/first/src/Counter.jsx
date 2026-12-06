import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  function increaseByOne(val) {
    return val + 1;
  }

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Counter &amp; Toggle</h2>
          <p className="muted-text">
            Interactive counter with helper updater function and visibility
            state.
          </p>
        </div>
        <span className="status-badge">
          {count === 0 ? "Neutral" : count > 0 ? "Positive" : "Negative"}
        </span>
      </div>

      <div className="example-block">
        <h3>Current Value</h3>
        <div className="counter-display">{count}</div>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setCount((prev) => increaseByOne(prev))}
          >
            Increment (+1)
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setCount((prev) => prev - 1)}
          >
            Decrement (-1)
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setCount(0)}
            disabled={count === 0}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="example-block">
        <h3>Visibility Toggle</h3>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? "Hide Text" : "Show Text"}
        </button>
        {visible && (
          <p className="info-banner">Hello! I am visible right now.</p>
        )}
      </div>
    </section>
  );
}

export default Counter;
