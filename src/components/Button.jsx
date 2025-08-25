function Button({ title = "submit", color }) {
  return (
    <div className="header">
      <button className="btn btn-primary">{title}</button>
    </div>
  );
}

export default Button;
