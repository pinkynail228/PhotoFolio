'use client';

import { Project } from "@/lib/types";
import { useEffect, useState } from "react";

export function ProjectHeader({ project }: { project: Project }) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Fade out header as user scrolls down
    const opacity = Math.max(0, 1 - scrollY / 600);
    const translateY = scrollY * 0.5; // Parallax effect

    return (
        <header
            className="relative z-10 pt-48 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto flex flex-col items-center text-center mix-blend-difference"
            style={{ opacity, transform: `translateY(${translateY}px)` }}
        >
            <span className="font-mono text-xs md:text-sm tracking-widest uppercase mb-4 opacity-70">
                {project.category} — {project.date}
            </span>
            <h1 className="text-5xl md:text-9xl font-light tracking-tighter uppercase mb-8">
                {project.title}
            </h1>
            <p className="max-w-2xl text-sm md:text-lg font-mono opacity-60 leading-relaxed">
                {project.description}
            </p>
        </header>
    );
}
