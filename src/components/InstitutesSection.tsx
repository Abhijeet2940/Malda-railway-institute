import React from "react";
import { InstituteCard } from "./InstituteCard";

const institutes = [
  {
    name: "Malda Railway Institute , Maldad",
    description:
      "Established in 1905, this historic institute hosts cultural events, indoor games, and remains a vibrant hub for railway families.",
  },
  {
    name: "Eastern Railway General Institute, Burdwan",
    description:
      "Founded in 1890, it offers an auditorium, library, and cultural programs, serving as a key recreational center for staff.",
  },
  {
    name: "Sarat Chandra Institute, Bandel",
    description:
      "Built in 1916, this institute honors Sarat Chandra, featuring cultural events, a library, school, and excellent infrastructure for all.",
  },
  {
    name: "General Railway Institute, Rampurhat",
    description:
      "Founded in 1915, it blends tradition and community service, with events, a gym, school, tailoring classes, and lush surroundings.",
  },
  {
    name: "Eastern Railway Institute, Azimganj",
    description:
      "Established in 1936, Eastern Railway Institute, Azimganj, serves as a vibrant center for sports, cultural programs, and celebrations.",
    highlighted: true,
  },
];

export const InstitutesSection: React.FC = () => {
  return (
    <section id="institutes" className="institutes">
      <div className="container">
        <p className="eyebrow">Howrah Division Institutes</p>
        <h2>Howrah Division Institutes</h2>
        <div className="institutes-grid">
          {institutes.map((inst) => (
            <InstituteCard key={inst.name} {...inst} />
          ))}
        </div>
      </div>
    </section>
  );
};

