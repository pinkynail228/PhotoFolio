'use client';

import { Project } from "@/lib/types";
import Link from "next/link";
import { KineticType } from "./KineticType";

export function BrutalistFooter({ nextProject }: { nextProject: Project }) {
    return (
        <footer className="relative min-h-screen bg-white text-black flex flex-col justify-center overflow-hidden">
            <Link href={`/v2/project/${nextProject.slug}`} className="group relative z-10 flex flex-col items-center justify-center h-full w-full">
                <span className="font-mono text-sm tracking-widest uppercase mb-8">Next Project</span>

                <div className="relative overflow-hidden w-full">
                    <div className="group-hover:-translate-y-full transition-transform duration-500">
                        <KineticType
                            text={nextProject.title}
                            className="text-[15vh] md:text-[25vh] font-black leading-none tracking-tighter text-black"
                            speed="fast"
                        />
                    </div>
                    <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <KineticType
                            text="CLICK TO VIEW — "
                            className="text-[15vh] md:text-[25vh] font-black leading-none tracking-tighter text-orange-600"
                            speed="fast"
                            direction="right"
                        />
                    </div>
                </div>
            </Link>
        </footer>
    );
}
