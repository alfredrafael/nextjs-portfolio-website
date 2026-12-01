import { Badge } from "@/components/ui/badge";
import { experienceData } from "@/app/data/resumeData";

export function Experience() {
  return (
    <section
      id="experience"
      className="mb-8 scroll-mt-16 md:mb-24 lg:mb-12 lg:scroll-mt-24"
    >
      <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
        Experience
      </h2>
      <hr />
      <br />
      <div>
        <ol>
          {experienceData.map((exp, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 sm:grid-cols-8 sm:gap-8 md:gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 -inset-y-4 hidden rounded-xl border border-border bg-card opacity-0 shadow-sm transition-opacity motion-reduce:transition-none lg:block lg:group-hover:opacity-100"
                />
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                  {exp.period}
                </header>
                <div className="z-10 sm:col-span-6 experience-content ml-0 -sm:ml-2">
                  <h3 className="text-base font-medium leading-tight text-foreground">
                    <span className="relative inline-block">
                      <strong className="block">{exp.title}</strong>
                      <i className="block text-muted-foreground">
                        {exp.company}
                      </i>
                    </span>
                  </h3>
                  <div className="mt-2 text-sm leading-relaxed text-foreground">
                    {exp.description}
                  </div>
                  <ul
                    className="mt-2 flex flex-wrap gap-2 technologiesUsedResume"
                    aria-label="Technologies used"
                  >
                    {exp.technologies.map((tech) => (
                      <li key={tech}>
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary/20"
                        >
                          {tech}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
