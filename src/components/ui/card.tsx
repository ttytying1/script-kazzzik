interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`bg-card border border-card-border rounded-2xl p-6 ${
        hover ? "gradient-border transition-all duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
