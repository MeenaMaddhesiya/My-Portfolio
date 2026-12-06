import { useState } from "react";

function UseStateExample() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>useState Examples</h2>
          <p className="muted-text">
            Manage numeric state and boolean visibility with React hooks.
          </p>
        </div>
        <span className="status-badge">Count: {count}</span>
      </div>

      <div className="example-block">
        <h3>Counter</h3>
        <div className="counter-display">{count}</div>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setCount((prev) => prev + 1)}
          >
            Increment
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setCount((prev) => prev - 1)}
          >
            Decrement
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="example-block">
        <h3>Toggle Visibility</h3>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setIsVisible((prev) => !prev)}
        >
          {isVisible ? "Hide Text" : "Show Text"}
        </button>
        {isVisible && (
          <p className="info-banner">Hello! I am visible right now.</p>
        )}
      </div>
    </section>
  );
}

export default UseStateExample;
