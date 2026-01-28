'use client';

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LikeButton } from "./LikeButton";
import { Project } from "@/lib/types";

interface PhotoModalProps {
    image: string;
    index: number;
    total: number;
    project: Project;
    nextLink: string;
    prevLink: string;
    closeLink: string;
}

export function PhotoModal({
    image,
    index,
    total,
    project,
    nextLink,
    prevLink,
    closeLink
}: PhotoModalProps) {
    const router = useRouter();

    // Handle Keyboard Events
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                router.push(closeLink);
            }
            if (e.key === "ArrowRight") {
                router.push(nextLink);
            }
            if (e.key === "ArrowLeft") {
                router.push(prevLink);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [closeLink, nextLink, prevLink, router]);

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12">
            {/* Backdrop - Click to Close */}
            <Link
                href={closeLink}
                className="absolute inset-0 bg-black/95 backdrop-blur-sm cursor-default"
                aria-label="Close Modal"
            />

            {/* Modal Content */}
            <div className="relative z-10 w-full max-w-7xl h-[85vh] bg-[#111] border border-white/10 flex flex-col md:flex-row overflow-hidden shadow-2xl animate-fade-in">

                {/* Left: Image Container */}
                <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden group">
                    <Image
                        src={image}
                        alt={`${project.title} - Photo ${index + 1}`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 70vw"
                        priority
                    />

                    {/* Floating Nav Arrows (Desktop) */}
                    <Link href={prevLink} className="absolute left-0 inset-y-0 w-24 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gradient-to-r from-black/50 to-transparent">
                        <span className="text-4xl text-white font-light">&larr;</span>
                    </Link>
                    <Link href={nextLink} className="absolute right-0 inset-y-0 w-24 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gradient-to-l from-black/50 to-transparent">
                        <span className="text-4xl text-white font-light">&rarr;</span>
                    </Link>
                </div>

                {/* Right: Sidebar / Meta */}
                <div className="w-full md:w-[350px] bg-[#111] border-l border-white/10 flex flex-col">
                    {/* Header */}
                    <div className="p-6 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center font-mono text-xs font-bold text-black border border-white/20">
                                {project.title.charAt(0)}
                            </div>
                            <span className="font-medium text-sm tracking-tight">{project.title}</span>
                        </div>
                        <Link href={closeLink} className="opacity-50 hover:opacity-100 p-2">
                            ✕
                        </Link>
                    </div>

                    {/* Scrollable Content (if needed, but mostly empty space for minimal vibe) */}
                    <div className="flex-1 p-6 overflow-y-auto font-mono text-xs opacity-60 leading-relaxed">
                        <p>FILE: {project.slug}_{index + 1}.RAW</p>
                        <p>DATE: {project.date}</p>
                        <p>CAT: {project.category}</p>
                        <br />
                        <p>{project.description}</p>
                        <br />
                        <p className="opacity-50">
                            Captured on digital medium format.
                            Processed via V2 Neural Engine.
                            No post-production applied.
                        </p>
                    </div>

                    {/* Footer / Interaction */}
                    <div className="p-6 border-t border-white/10 bg-[#0f0f0f]">
                        <div className="mb-4 flex items-center justify-between font-mono text-xs opacity-50">
                            <span>INDEX {index + 1} / {total}</span>
                        </div>
                        <LikeButton slug={`${project.slug}-${index}`} />
                        <div className="mt-4 text-[10px] font-mono opacity-30 uppercase">
                            Press ESC to close
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
