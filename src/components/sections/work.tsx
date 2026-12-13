import { categories, DEFAULT_CATEGORY } from "@/content/categories";
import { projects } from "@/content/projects";
import { toCardData } from "../project-card";
import { Reveal } from "../reveal";
import { Accent, Container, SectionHeading } from "../ui";
import { WorkExplorer, type CategoryData } from "../work-explorer";

export function Work() {
  // For each category: its projects, and which of them use each of its skills.
  const data: CategoryData[] = categories.map((cat) => {
    const inCategory = projects.filter((p) => p.categories.includes(cat.id));
    return {
      ...cat,
      projects: inCategory.map((p) => p.slug),
      skills: cat.skills.map((name) => ({
        name,
        projects: inCategory.filter((p) => p.stack.includes(name)).map((p) => p.slug),
      })),
    };
  });

  return (
    <section id="work" className="py-24 md:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title={
              <>
                Projects across <Accent>the whole stack</Accent>
              </>
            }
            description="Choose a category to open it in the workspace, then pick a skill to jump to the projects where I used it."
          />
        </Reveal>

        <WorkExplorer categories={data} defaultCategory={DEFAULT_CATEGORY} projects={projects.map(toCardData)} />
      </Container>
    </section>
  );
}
