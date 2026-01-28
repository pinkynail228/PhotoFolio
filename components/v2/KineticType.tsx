'use client';

import { clsx } from "clsx";

export function KineticType({ text, speed = "normal", direction = "left", className }: { text: string, speed?: "slow" | "normal" | "fast", direction?: "left" | "right", className?: string }) {
    // Simple CSS animation via Tailwind generic utilities would require customizing config for keyframes.
    // For now, let's use a simple inline style or just assume we add keyframes to globals.css
    // Actually, let's just make a long duplicated string and translate it.

    const speedClass = speed === "slow" ? "duration-[40s]" : speed === "fast" ? "duration-[10s]" : "duration-[20s]";
    const dirClass = direction === "right" ? "animate-scroll-right" : "animate-scroll-left";

    return (
        <div className={clsx("flex whitespace-nowrap overflow-hidden select-none", className)}>
            <div className={clsx("flex shrink-0 gap-8 items-center", dirClass /* We need to define this in globals.css */)}>
                {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="shrink-0">
                        {text} <span className="mx-4 opacity-30">—</span>
                    </span>
                ))}
            </div>
            <div className={clsx("flex shrink-0 gap-8 items-center", dirClass)} aria-hidden="true">
                {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="shrink-0">
                        {text} <span className="mx-4 opacity-30">—</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
