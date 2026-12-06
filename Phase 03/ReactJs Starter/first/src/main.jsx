import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./style.css";
import App from "./App.jsx";
import { Conditionals } from "./Conditionals.jsx";
import Counter from "./Counter.jsx";
import { Event } from "./Event.jsx";
import FetchAPI from "./FetchAPI.jsx";
import { Footer } from "./Footer.jsx";
import Form from "./Form.jsx";
import Navbar from "./Navbar.jsx";
import PageNotFound from "./PageNotFound.jsx";
import UseStateExample from "./UseStateExample.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Conditionals />} />
              <Route path="/use-state" element={<UseStateExample />} />
              <Route path="/counter" element={<Counter />} />
              <Route path="/event" element={<Event />} />
              <Route path="/form" element={<Form />} />
              <Route path="/fetch-api" element={<FetchAPI />} />
              <Route
                path="/app/:number"
                element={
                  <App
                    title="iPhone 16"
                    desc="A18 chip, 48MP Fusion camera, and all-day battery life in a sleek aerospace-grade design."
                    price={100000}
                  />
                }
              />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>
);
