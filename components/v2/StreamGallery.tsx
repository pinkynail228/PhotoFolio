'use client';

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";

export function StreamGallery({ project }: { project: Project }) {
    return (
        <section className="bg-[#0a0a0a] text-white">
            {project.images.map((image, index) => (
                <div key={index} className="relative w-full min-h-screen flex flex-col justify-center items-center py-24">
                    {/* Sticky Index Number: Placed aside the image */}
                    <div className="absolute left-6 md:left-12 top-24 bottom-24 w-12 flex flex-col justify-start pointer-events-none z-10 mix-blend-difference">
                        <span className="sticky top-1/2 -translate-y-1/2 text-6xl md:text-9xl font-black opacity-30">
                            {index < 9 ? `0${index + 1}` : index + 1}
                        </span>
                    </div>

                    {/* The Image */}
                    <div className="relative w-[90vw] h-[80vh] md:w-[60vw] md:h-[90vh] group cursor-zoom-in">
                        <Link href={`/v2/project/${project.slug}/photo/${index}`} className="absolute inset-0 z-20" />
                        <Image
                            src={image}
                            alt={`Scan ${index + 1}`}
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            sizes="90vw"
                        />
                    </div>

                    {/* Caption */}
                    <div className="mt-4 font-mono text-xs opacity-30">
                        FIG. {index + 1} — DATA_STREAM
                    </div>
                </div>
            ))}
        </section>
    );
}
