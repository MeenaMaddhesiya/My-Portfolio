import { useState } from "react";

export const Conditionals = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showBanner, setShowBanner] = useState(true);

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Conditional Rendering</h2>
          <p className="muted-text">
            Demonstrates ternary (<code>? :</code>) and logical AND (
            <code>&amp;&amp;</code>) patterns in JSX.
          </p>
        </div>
        <span className="status-badge">
          {isDarkMode ? "Dark Mode" : "Light Mode"}
        </span>
      </div>

      <div className="example-block">
        <h3>1. Ternary Operator (? :)</h3>
        <div
          className={`theme-preview ${
            isDarkMode ? "theme-dark" : "theme-light"
          }`}
        >
          <p className="preview-title">
            {isDarkMode ? "Dark Theme Active" : "Light Theme Active"}
          </p>
          <p className="preview-subtitle">
            {isDarkMode
              ? "High-contrast dark surface for low-light environments."
              : "Crisp light surface for bright daytime readability."}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setIsDarkMode((prev) => !prev)}
        >
          Switch to {isDarkMode ? "Light" : "Dark"}
        </button>
      </div>

      <div className="example-block">
        <h3>2. Logical AND (&amp;&amp;)</h3>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowBanner((prev) => !prev)}
        >
          {showBanner ? "Hide Notice" : "Show Notice"}
        </button>

        {showBanner && (
          <div className="info-banner" role="status">
            This notice renders only when <code>showBanner</code> is{" "}
            <strong>true</strong>.
          </div>
        )}
      </div>
    </section>
  );
};
