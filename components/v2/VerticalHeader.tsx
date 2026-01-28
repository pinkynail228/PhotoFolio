'use client';

import { Project } from "@/lib/types";
import { KineticType } from "./KineticType";
import { LikeButton } from "./LikeButton";

export function VerticalHeader({ project }: { project: Project }) {
    return (
        <header className="relative min-h-screen flex flex-col justify-between py-12 bg-[#0a0a0a] text-white overflow-hidden">
            {/* Top Meta */}
            <div className="px-6 md:px-12 flex justify-between items-start font-mono text-xs md:text-sm uppercase opacity-50 z-10">
                <div className="flex flex-col gap-2">
                    <span>{project.category}</span>
                    <span>{project.date}</span>
                </div>
                <div className="flex gap-4 items-center">
                    <LikeButton slug={project.slug} />
                    <span>index 01 / 07</span>
                </div>
            </div>

            {/* Kinetic Title */}
            <div className="my-auto py-24 mix-blend-exclusion z-10">
                <KineticType
                    text={`${project.title} — ${project.category}`}
                    speed="slow"
                    className="text-[15vh] md:text-[25vh] font-black leading-none tracking-tighter"
                />
            </div>

            {/* Massive Description */}
            <div className="px-6 md:px-12 max-w-4xl z-10">
                <p className="text-2xl md:text-5xl font-light leading-tight tracking-tight opacity-80">
                    {project.description}
                </p>
            </div>

            {/* Background noise/texture could go here */}
        </header>
    );
}
