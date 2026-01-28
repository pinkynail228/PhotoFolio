'use client';

import { Project } from "@/lib/types";
import Link from "next/link";

interface ProjectListProps {
    projects: Project[];
    onHover: (image: string | null) => void;
}

export function ProjectList({ projects, onHover }: ProjectListProps) {
    return (
        <div className="z-10 relative px-6 md:px-12 pb-32 mix-blend-difference text-white">
            <div className="flex justify-between items-end border-b border-white/20 pb-4 mb-8">
                <span className="font-mono text-xs opacity-50 uppercase">Project Index</span>
                <span className="font-mono text-xs opacity-50">({projects.length})</span>
            </div>

            <ul className="flex flex-col">
                {projects.map((project) => (
                    <li key={project.slug} className="group relative">
                        <Link
                            href={`/project/${project.slug}`}
                            className="block py-6 md:py-10 border-b border-white/10 group-last:border-none transition-opacity duration-300 opacity-60 hover:opacity-100"
                            onMouseEnter={() => onHover(project.coverImage)}
                            onMouseLeave={() => onHover(null)}
                        >
                            <div className="flex items-baseline justify-between">
                                <h2 className="text-4xl md:text-8xl font-medium tracking-tighter lowercase group-hover:translate-x-4 transition-transform duration-500 ease-out">
                                    {project.title}
                                </h2>
                                <span className="hidden md:block font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {project.category} — {project.date}
                                </span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
