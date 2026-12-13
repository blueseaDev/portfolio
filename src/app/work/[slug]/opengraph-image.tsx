import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = `Case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  return renderOgImage({
    eyebrow: project ? `Case study · ${project.industry}` : "Case study",
    title: project?.title ?? site.name,
    subtitle: project?.tagline ?? site.description,
    accent: project?.color,
  });
}
