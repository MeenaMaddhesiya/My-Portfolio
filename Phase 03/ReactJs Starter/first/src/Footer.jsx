export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-brand">ReactJS Starter Playground</span>
        <span className="footer-copy">
          &copy; {year} React Starter. Built for learning React fundamentals.
        </span>
      </div>
    </footer>
  );
};
