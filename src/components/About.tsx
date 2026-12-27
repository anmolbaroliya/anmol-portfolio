
import { GraduationCap } from "lucide-react";
import about from "../data/about.json";

/** JSON-driven professional introduction, statistics and education. */
export default function About() {
  return (
    <section className="about section section-wrap" id="about">
      <div className="section-kicker">
        {about.section.number} / {about.section.title}
      </div>

      <div className="about-grid">
        <h2>
          {about.heading.line1}
          <br />
          {about.heading.line2}{" "}
          <em>{about.heading.highlight}</em>
        </h2>

        <div className="about-body">
          <p className="large-copy">
            {about.content.introduction}
          </p>

          <p>{about.content.description}</p>

          <div className="stat-row">
            {about.statistics.map((stat) => (
              <div key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={21} />
            </div>

            <div className="education-content">
              <span className="education-label">
                {about.education.label}
              </span>

              <h3>{about.education.degree}</h3>

              <div className="education-meta">
                <span>{about.education.duration}</span>
                <span className="education-dot">•</span>
                <span>
                  {about.education.scoreLabel}: {about.education.score}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
