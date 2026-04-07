interface ContrastPillProps {
  icon: string;
  ratio: number;
  rating: string;
  theme: "light" | "dark";
}

export function ContrastPill({ icon, ratio, rating, theme }: ContrastPillProps) {
  return (
    <div className={`contrast-pill ${theme}`}>
      <span>{icon}</span>
      <span>{ratio.toFixed(2)}</span>
      <span className="rating">{rating}</span>
      <style jsx>{`
        .contrast-pill {
          display: flex;
          gap: 4px;
          padding: 2px 8px;
          border-radius: 20px;
          font-size: 0.65rem;
          font-weight: 700;
          align-items: center;
          background: rgba(0,0,0,0.1);
        }
        .contrast-pill.light {
          border: 1px solid rgba(0,0,0,0.1);
        }
        .contrast-pill.dark {
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .rating {
          opacity: 0.8;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
