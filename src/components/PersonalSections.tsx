import { SKILLS } from "@/lib/portfolio";

export function SkillGrid() {
  return (
    <div className="skill-grid">
      {Object.entries(SKILLS).map(([category, items]) => (
        <div className="skill-group" key={category}>
          <h3>{category}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
