function Card({ children, className = "" }) {
  return <div className={`panel ${className}`}>{children}</div>;
}

export default Card;
