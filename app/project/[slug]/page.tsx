import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { CinematicGallery } from "@/components/project/CinematicGallery";

export async function generateStaticParams() {
    const projects = await getAllProjects();
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    // Find next project for navigation
    const allProjects = await getAllProjects();
    const currentIndex = allProjects.findIndex(p => p.slug === slug);
    const nextProject = allProjects[currentIndex + 1] || allProjects[0]; // Loop back to start

    return (
        <article className="min-h-screen bg-[#111] text-white selection:bg-orange-500 selection:text-white">
            {/* Navigation Bar (Simple Absolute) */}
            <nav className="fixed top-0 left-0 right-0 z-50 p-6 md:p-12 mix-blend-difference flex justify-between items-start">
                <Link href="/" className="uppercase font-medium text-sm tracking-tight hover:opacity-50 transition-opacity">
                    Index
                </Link>
                <span className="font-mono text-xs opacity-50">{currentIndex + 1} / {allProjects.length}</span>
            </nav>

            <ProjectHeader project={project} />

            <CinematicGallery images={project.images} />

            {/* Next Project Teaser */}
            <footer className="min-h-[50vh] flex flex-col justify-center items-center py-24 border-t border-white/10 mx-6 md:mx-12">
                <span className="font-mono text-xs uppercase opacity-50 mb-8">Next Project</span>
                <Link
                    href={`/project/${nextProject.slug}`}
                    className="group text-center"
                >
                    <h2 className="text-5xl md:text-9xl font-medium tracking-tighter lowercase group-hover:scale-105 transition-transform duration-500">
                        {nextProject.title}
                    </h2>
                    <p className="mt-4 font-mono text-sm opacity-50 group-hover:opacity-100 transition-opacity">
                        View Case Study →
                    </p>
                </Link>
            </footer>
        </article>
    );
}
