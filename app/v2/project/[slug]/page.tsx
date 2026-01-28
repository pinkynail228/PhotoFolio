import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { notFound } from "next/navigation";
import { VerticalHeader } from "@/components/v2/VerticalHeader";
import { StreamGallery } from "@/components/v2/StreamGallery";
import { BrutalistFooter } from "@/components/v2/BrutalistFooter";

export async function generateStaticParams() {
    const projects = await getAllProjects();
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function V2ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const allProjects = await getAllProjects();
    const currentIndex = allProjects.findIndex((p) => p.slug === slug);
    const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

    return (
        <main className="bg-[#0a0a0a] min-h-screen">
            <VerticalHeader project={project} />
            <StreamGallery project={project} />
            <BrutalistFooter nextProject={nextProject} />

            {/* Fixed Nav Back */}
            <a href="/v2" className="fixed top-6 left-6 z-50 mix-blend-difference text-white font-mono text-xs uppercase hover:underline">
                &larr; Back to Reel
            </a>
        </main>
    );
}
