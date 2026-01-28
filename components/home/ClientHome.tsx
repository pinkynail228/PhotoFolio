'use client';

import { useState } from "react";
import { Project } from "@/lib/types";
import { Hero } from "./Hero";
import { ProjectList } from "./ProjectList";
import Image from "next/image";

export function ClientHome({ projects, initialHeroImage }: { projects: Project[], initialHeroImage: string }) {
    // activeImage is the hover state. If null, we show the initialHeroImage.
    const [activeImage, setActiveImage] = useState<string | null>(null);

    // The image to display: Hover takes precedence, otherwise fallback to hero.
    const displayImage = activeImage || initialHeroImage;

    return (
        <main className="relative min-h-screen bg-[#111] text-white overflow-hidden selection:bg-orange-500 selection:text-white">
            {/* Dynamic Background Layer */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 transition-opacity duration-700">
                    <Image
                        key={displayImage} // Key forces fade when source changes if using Framer, but here standard CSS.
                        // Actually, for smooth crossfade between arbitrary images, we need two layers or a verified transition.
                        // For MVP simplicity + Next.js Image:
                        src={displayImage}
                        alt="Background"
                        fill
                        className="object-cover opacity-60 transition-all duration-700 ease-in-out"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/30" /> {/* Overlay for text readability */}
                </div>
            </div>

            {/* Content Scroll Container */}
            <div className="relative z-10">
                <Hero />
                <ProjectList projects={projects} onHover={setActiveImage} />
            </div>
        </main>
    );
}
