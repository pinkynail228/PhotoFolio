import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { notFound } from "next/navigation";
import { PhotoModal } from "@/components/v2/PhotoModal";

export async function generateStaticParams() {
    const projects = await getAllProjects();
    const params: { slug: string; index: string }[] = [];

    projects.forEach((project) => {
        project.images.forEach((_, index) => {
            params.push({ slug: project.slug, index: index.toString() });
        });
    });

    return params;
}

export default async function PhotoPage({
    params,
}: {
    params: Promise<{ slug: string; index: string }>;
}) {
    const { slug, index: indexStr } = await params;
    const index = parseInt(indexStr, 10);
    const project = await getProjectBySlug(slug);

    if (!project || isNaN(index) || !project.images[index]) {
        notFound();
    }

    const image = project.images[index];
    const total = project.images.length;

    // Navigation Logic
    const nextIndex = (index + 1) % total;
    const prevIndex = (index - 1 + total) % total;

    // Navigation Links
    const nextLink = `/v2/project/${slug}/photo/${nextIndex}`;
    const prevLink = `/v2/project/${slug}/photo/${prevIndex}`;
    const closeLink = `/v2/project/${slug}`;

    return (
        <PhotoModal
            image={image}
            index={index}
            total={total}
            project={project}
            nextLink={nextLink}
            prevLink={prevLink}
            closeLink={closeLink}
        />
    );
}
