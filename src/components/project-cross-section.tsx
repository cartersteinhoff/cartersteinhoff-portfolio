import { HorizonView } from "@/components/horizon-view";
import styles from "@/components/horizon-view.module.css";
import type { PortfolioProject } from "@/data/site";
import { technologies } from "@/data/technologies";

type ProjectCrossSectionProps = {
  readonly project: PortfolioProject;
  readonly eager?: boolean;
};

/** A project's interface above the line and its real architecture below it. */
export function ProjectCrossSection({ project, eager }: ProjectCrossSectionProps) {
  const { architecture, technologyStack } = project.caseStudy;
  const stack = technologyStack.groups.flatMap((group) =>
    group.technologies.map((item) => technologies[item.id]),
  );
  const portrait =
    "responsiveProof" in project.caseStudy
      ? project.caseStudy.responsiveProof.screens[0]
      : undefined;

  return (
    <HorizonView
      title={project.title}
      image={{ src: project.image, alt: project.imageAlt }}
      portrait={portrait ? { src: portrait.image, alt: portrait.alt } : undefined}
      eager={eager}
    >
      <ol>
        {architecture.items.map((item) => (
          <li className={styles.layer} key={item.label}>
            <strong>{item.label}</strong>
            <p>{item.value}</p>
          </li>
        ))}
      </ol>
      <div className={`${styles.layer} ${styles.bedrock}`}>
        <strong>Built on</strong>
        <ul>
          {stack.map((technology) => (
            <li key={technology.name}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={technology.icon.path} fill="currentColor" />
              </svg>
              {technology.name}
            </li>
          ))}
        </ul>
      </div>
    </HorizonView>
  );
}
