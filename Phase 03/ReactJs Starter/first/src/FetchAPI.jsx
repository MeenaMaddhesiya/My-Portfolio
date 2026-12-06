import { useCallback, useEffect, useState } from "react";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts?_limit=12";

const FetchAPI = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const loadPosts = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(POSTS_URL, { signal });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Failed to fetch posts.");
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPosts(controller.signal);
    return () => controller.abort();
  }, [loadPosts]);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Fetch API Demo</h2>
          <p className="muted-text">
            Fetches live posts with loading, error handling, and search filter.
          </p>
        </div>
        <span className="status-badge">
          {loading ? "Loading..." : `${filteredPosts.length} Posts`}
        </span>
      </div>

      <div className="fetch-toolbar">
        <input
          type="search"
          placeholder="Filter posts by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Filter posts by title"
        />
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => loadPosts()}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => loadPosts()}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="spinner" aria-hidden="true" />
          <p className="muted-text">Fetching posts from JSONPlaceholder...</p>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="empty-state">
          <p className="muted-text">No posts match &ldquo;{query}&rdquo;.</p>
        </div>
      ) : (
        <ul className="posts-grid">
          {filteredPosts.map((post) => (
            <li key={post.id} className="post-card">
              <span className="post-id">Post #{post.id}</span>
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FetchAPI;
