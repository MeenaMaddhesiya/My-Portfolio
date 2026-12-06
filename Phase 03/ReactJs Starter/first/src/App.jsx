import { Link, useNavigate, useParams } from "react-router";
import Desc from "./Desc";

function App({ title, desc, price = 0 }) {
  const navigate = useNavigate();
  const { number = "guest" } = useParams();

  const handleClick = () => {
    console.log(`${title} clicked!`);
    navigate("/form");
  };

  const formattedName = number.replace(/-/g, " ").toUpperCase();
  const formattedPrice = Number(price).toLocaleString("en-IN");

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Dynamic Route &amp; Product Card</h2>
          <p className="muted-text">
            Reads the <code>:number</code> route parameter and navigates
            programmatically.
          </p>
        </div>
        <span className="status-badge">Param: {formattedName}</span>
      </div>

      <article className="product-card">
        <div className="product-card-top">
          <span className="product-greeting">Hello, {formattedName}</span>
          <span className="product-price">₹{formattedPrice}</span>
        </div>

        <h3 className="product-title">{title}</h3>
        <p className="card-desc">{desc}</p>

        <Desc onAction={handleClick}>
          <p className="muted-text">
            Ready to place an order or inquire? Continue to the validated form.
          </p>
        </Desc>
      </article>

      <div className="param-switcher">
        <span className="muted-text">Try different route params:</span>
        <div className="btn-group">
          <Link to="/app/iphone-16" className="btn btn-outline btn-sm">
            /app/iphone-16
          </Link>
          <Link to="/app/vip-member" className="btn btn-outline btn-sm">
            /app/vip-member
          </Link>
          <Link to="/app/demo-42" className="btn btn-outline btn-sm">
            /app/demo-42
          </Link>
        </div>
      </div>
    </section>
  );
}

export default App;
