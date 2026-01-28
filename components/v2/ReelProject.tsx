'use client';

import { Project } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ReelProject({ project, index }: { project: Project; index: number }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative h-[80vh] w-[80vw] md:w-[40vw] shrink-0 snap-center flex flex-col justify-end p-4 group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={`/v2/project/${project.slug}`} className="absolute inset-0 z-20" />

            {/* Image Container */}
            <div className="absolute inset-0 overflow-hidden bg-gray-900 border border-white/10 transition-colors hover:border-white/50">
                <div className={`relative w-full h-full transition-transform duration-1000 ease-out ${isHovered ? 'scale-105' : 'scale-100'}`}>
                    <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        sizes="(max-width: 768px) 80vw, 40vw"
                    />
                </div>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="relative z-10 pointer-events-none transform transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-baseline justify-between mb-2">
                    <span className="font-mono text-xs text-orange-500 tracking-widest uppercase">
                        {index < 9 ? `0${index + 1}` : index + 1}
                    </span>
                    <span className="font-mono text-xs opacity-50 uppercase">{project.date}</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-medium tracking-tighter uppercase mb-4 leading-none">
                    {project.title}
                </h2>
                <div className={`overflow-hidden transition-all duration-500 ${isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="font-mono text-xs md:text-sm opacity-70 max-w-sm">
                        {project.description}
                    </p>
                </div>
            </div>
        </div>
    );
}
