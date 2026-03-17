import React from "react";

interface InstituteCardProps {
  name: string;
  description: string;
  highlighted?: boolean;
}

export const InstituteCard: React.FC<InstituteCardProps> = ({
  name,
  description,
  highlighted,
}) => {
  return (
    <article className={`institute-card ${highlighted ? "highlighted" : ""}`}>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="card-actions">
        <button className="primary-button">Book Now</button>
        <button className="secondary-button">View Details</button>
      </div>
    </article>
  );
};

