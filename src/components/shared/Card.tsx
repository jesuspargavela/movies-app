import "./card.css";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="card-container">
      {children}
    </div>
  );
}

export default Card;
