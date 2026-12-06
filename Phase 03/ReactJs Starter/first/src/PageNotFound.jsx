import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <section className="example-section not-found-card">
      <span className="status-badge badge-danger">Error 404</span>
      <h1>Page Not Found</h1>
      <p className="muted-text">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="btn-group centered">
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
        <Link to="/form" className="btn btn-secondary">
          Open Form Demo
        </Link>
      </div>
    </section>
  );
};

export default PageNotFound;
