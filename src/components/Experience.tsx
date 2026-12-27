import { BriefcaseBusiness } from "lucide-react";
import experience from "../data/experience.json";

/** Career timeline populated from experience.json. */
export default function Experience() {
  return (
    <section className="experience section section-wrap" id="experience">
      <div className="section-heading">
        <div><span className="section-kicker">04 / JOURNEY</span><h2>Experience & <em>growth.</em></h2></div>
        <p>Learning, building and delivering across teams and technologies.</p>
      </div>
      <div className="timeline">
        {experience.map((item) => (
          <article className="timeline-item" key={`${item.company}-${item.period}`}>
            <div className="timeline-marker"><BriefcaseBusiness size={16} /></div>
            <div className="timeline-content">
              <div className="timeline-period">{item.period}</div>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
