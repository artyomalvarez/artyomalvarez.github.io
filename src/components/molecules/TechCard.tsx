// src/components/molecules/TechCard.tsx
import type { CSSProperties, ReactNode } from "react";
import "./tech-card.css";

interface TechCardProps {
  name: string;
  icon: ReactNode;
  color?: string;
  isExploring?: boolean;
}

export const TechCard = ({ name, icon, color, isExploring }: TechCardProps) => {
  const style = color
    ? ({ "--skill-color": color } as CSSProperties)
    : undefined;

  return (
    <div
      className={`tech-pill${isExploring ? " is-exploring" : ""}`}
      style={style}
    >
      <span className="tech-pill-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="tech-pill-name">{name}</span>
    </div>
  );
};
