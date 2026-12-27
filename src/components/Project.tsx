
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import projectsData from "../data/projects.json";
import "./Project.css";

type Project = {
  title: string;
  category: "Professional" | "Personal";
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
};

type Filter = "All" | "Professional" | "Personal";

const projects = projectsData as Project[];
const filters: Filter[] = ["All", "Professional", "Personal"];

/** Filterable horizontal project carousel. */
export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );

  const updateScrollButtons = () => {
    const element = carouselRef.current;
    if (!element) return;

    setIsAtStart(element.scrollLeft <= 1);
    setIsAtEnd(
      element.scrollLeft + element.clientWidth >= element.scrollWidth - 1,
    );
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const card = carouselRef.current.querySelector(".project-card");
    const cardWidth = card?.getBoundingClientRect().width ?? 0;

    carouselRef.current.scrollBy({
      left: direction === "right" ? cardWidth + 16 : -(cardWidth + 16),
      behavior: "smooth",
    });
  };

  const handleFilterChange = (item: Filter) => {
    setFilter(item);
    setIsAtStart(true);
    setIsAtEnd(false);

    requestAnimationFrame(() => {
      carouselRef.current?.scrollTo({
        left: 0,
        behavior: "instant",
      });

      updateScrollButtons();
    });
  };

  return (
    <section className="work section" id="work">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">03 / SELECTED WORK</span>
            <h2>
              Featured <em>Projects.</em>
            </h2>
          </div>

          <p>A selection of professional work and personal projects.</p>
        </div>

        <div className="project-toolbar">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => {
              const count =
                item === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === item)
                      .length;

              return (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? "active" : ""}
                  onClick={() => handleFilterChange(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="project-carousel-controls">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              disabled={isAtStart}
              aria-label="Previous projects"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              disabled={isAtEnd}
              aria-label="Next projects"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div
            className="project-carousel"
            ref={carouselRef}
            onScroll={updateScrollButtons}
          >
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      console.error("Project image not found:", project.image);
                    }}
                  />
                </div>

                <div className="project-info">
                  <div className="project-topline">
                    <span>{project.category}</span>
                    <span>
                      {String(projects.indexOf(project) + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>
                        <CheckCircle2 size={14} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-stack" aria-label="Technologies used">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-projects">
            No projects found in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
