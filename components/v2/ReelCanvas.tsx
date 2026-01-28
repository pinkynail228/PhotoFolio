'use client';

import { Project } from "@/lib/types";
import { KineticType } from "./KineticType";
import { ReelProject } from "./ReelProject";
import { useEffect, useRef } from "react";

export function ReelCanvas({ projects }: { projects: Project[] }) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Optional: Horizontal scroll with wheel (for desktop users without trackpad)
    useEffect(() => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY !== 0) {
                // If moving vertically, translate to horizontal
                // e.preventDefault(); // Optional: block vertical scroll? Might be annoying.
                // Let's only hijack if no vertical scroll is possible or if user explicitly wants it.
                // For now, native shift+scroll is better UX than janky JS hijacking.
            }
        };
        // el.addEventListener('wheel', onWheel);
        // return () => el.removeEventListener('wheel', onWheel);
    }, []);

    return (
        <div className="relative min-h-screen bg-[#0a0a0a] text-white flex flex-col justify-center overflow-hidden">
            {/* Background Kinetic Type */}
            <div className="absolute top-[10%] left-0 right-0 -rotate-2 opacity-10 pointer-events-none z-0 mix-blend-color-dodge">
                <KineticType text="PORTFOLIO — 2026 — VISUAL ESSAYS" className="text-[20vh] font-black leading-none" />
            </div>
            <div className="absolute bottom-[10%] left-0 right-0 rotate-1 opacity-5 pointer-events-none z-0">
                <KineticType text="JOHN DOE — PHOTOGRAPHY — ART DIRECTION" direction="right" className="text-[15vh] font-black leading-none" />
            </div>

            {/* Horizontal Scroll Track */}
            <div
                ref={scrollContainerRef}
                className="relative z-10 flex gap-8 md:gap-32 overflow-x-auto snap-x snap-mandatory px-8 md:px-[20vw] items-center h-[80vh] scrollbar-hide"
            >
                {/* Intro Slide */}
                <div className="shrink-0 w-[80vw] md:w-[40vw] snap-center flex flex-col justify-center">
                    <p className="font-mono text-xs text-orange-500 mb-4 tracking-widest">EST. 2026</p>
                    <h1 className="text-7xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.8]">
                        Visual<br />Index<br />V.02
                    </h1>
                    <p className="mt-8 font-mono text-sm opacity-50 max-w-xs">
                        Scroll horizontally to explore selected works. <br />
                        <span className="opacity-30">Shift + Scroll or Trackpad.</span>
                    </p>
                </div>

                {/* Projects */}
                {projects.map((p, i) => (
                    <ReelProject key={p.slug} project={p} index={i} />
                ))}

                {/* Outro Slide */}
                <div className="shrink-0 w-[50vw] snap-center flex flex-col justify-center items-start border-l border-white/10 pl-16">
                    <h2 className="text-5xl font-medium tracking-tight mb-8">Contact</h2>
                    <ul className="space-y-4 font-mono text-sm opacity-60">
                        <li><a href="#" className="hover:text-white">Email &rarr;</a></li>
                        <li><a href="#" className="hover:text-white">Instagram &rarr;</a></li>
                        <li><a href="#" className="hover:text-white">Twitter &rarr;</a></li>
                    </ul>
                </div>
                {/* Spacer */}
                <div className="shrink-0 w-[10vw]"></div>
            </div>

            {/* Progress / Fixed UI */}
            <div className="fixed bottom-8 left-8 z-20 font-mono text-xs">
                v.02 [EXP]
            </div>
            <div className="fixed bottom-8 right-8 z-20 font-mono text-xs flex gap-4">
                <span>SCROLL →</span>
            </div>
        </div>
    );
}
