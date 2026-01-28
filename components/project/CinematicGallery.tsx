'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

// Helper component for individual image reveal
function RevealImage({ src, index, className }: { src: string; index: number; className?: string }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={clsx(
                "relative bg-gray-900 overflow-hidden transition-all duration-1000 ease-out transform",
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95",
                className
            )}
        >
            <Image
                src={src}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover"
                sizes="100vw"
            />
        </div>
    );
}

export function CinematicGallery({ images }: { images: string[] }) {
    // We want a "Rhythm" layout: 
    // 1. Full width
    // 2. Halves
    // 3. Halves
    // 4. Full width
    // ... loop

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 md:px-8 max-w-[1920px] mx-auto pb-32">
            {images.map((img, i) => {
                // Cycle pattern: 0 -> Full, 1,2 -> Half, 3 -> Full, 4,5 -> Half
                const isFullWidth = i % 3 === 0;

                return (
                    <RevealImage
                        key={i}
                        src={img}
                        index={i}
                        className={clsx(
                            "aspect-[3/4] md:aspect-[4/3] w-full",
                            isFullWidth ? "md:col-span-2 md:aspect-[21/9] min-h-[60vh]" : "md:col-span-1"
                        )}
                    />
                );
            })}
        </div>
    );
}
