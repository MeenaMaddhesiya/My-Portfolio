const Desc = ({ onAction, children }) => {
  return (
    <div className="product-desc-footer">
      {children}
      <button type="button" className="btn btn-primary" onClick={onAction}>
        Proceed to Order Form
      </button>
    </div>
  );
};

export default Desc;
