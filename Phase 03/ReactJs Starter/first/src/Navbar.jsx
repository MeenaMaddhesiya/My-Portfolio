import { Link, NavLink } from "react-router";

const NAV_ITEMS = [
  { to: "/", label: "Conditionals", end: true },
  { to: "/use-state", label: "Use State" },
  { to: "/counter", label: "Counter" },
  { to: "/event", label: "Events" },
  { to: "/form", label: "Form" },
  { to: "/fetch-api", label: "Fetch API" },
  { to: "/app/iphone-16", label: "Product Card" },
];

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand">
          <span className="brand-badge">R</span>
          <span className="brand-text">React Starter</span>
        </Link>

        <ul className="nav-links">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
