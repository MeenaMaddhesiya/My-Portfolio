import { useState } from "react";

export const Event = () => {
  const [text, setText] = useState("");
  const [clicks, setClicks] = useState(0);
  const [lastEventInfo, setLastEventInfo] = useState("No button clicks yet.");

  function handleButtonClick(event) {
    const nextClicks = clicks + 1;
    setClicks(nextClicks);
    setLastEventInfo(
      `Event "${event.type}" fired on <${event.currentTarget.tagName.toLowerCase()}> at ${new Date().toLocaleTimeString()}`
    );
  }

  function handleInputChange(event) {
    setText(event.target.value);
  }

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Event Handling</h2>
          <p className="muted-text">
            Capture synthetic click and input change events in real time.
          </p>
        </div>
        <span className="status-badge">Clicks: {clicks}</span>
      </div>

      <div className="example-block">
        <h3>Click Event</h3>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleButtonClick}
          >
            Trigger Click Event
          </button>
          {clicks > 0 && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setClicks(0);
                setLastEventInfo("Counter cleared.");
              }}
            >
              Reset Clicks
            </button>
          )}
        </div>
        <p className="info-banner">{lastEventInfo}</p>
      </div>

      <div className="example-block">
        <h3>Controlled Input (onChange)</h3>
        <div className="form-group">
          <label htmlFor="event-text-input">Live Mirror Input</label>
          <input
            id="event-text-input"
            type="text"
            name="text"
            value={text}
            placeholder="Type something to mirror..."
            onChange={handleInputChange}
          />
        </div>
        <div className="mirror-box">
          <span className="mirror-label">
            Output ({text.length} {text.length === 1 ? "char" : "chars"}):
          </span>
          <p className="mirror-value">
            {text.trim() ? text : "Start typing above to see live output..."}
          </p>
        </div>
      </div>
    </section>
  );
};
