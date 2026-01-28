'use client';

import { useState, useEffect } from "react";
import { clsx } from "clsx";

export function LikeButton({ slug }: { slug: string }) {
    const [count, setCount] = useState<number | null>(null);
    const [isPumping, setIsPumping] = useState(false);

    // Fetch initial count
    useEffect(() => {
        fetch(`/api/likes?slug=${slug}`)
            .then(res => res.json())
            .then(data => setCount(data.count));
    }, [slug]);

    const handleLike = async () => {
        if (count === null) return;

        // Optimistic update
        setCount(c => (c ? c + 1 : 1));
        setIsPumping(true);
        setTimeout(() => setIsPumping(false), 200);

        // API call
        await fetch('/api/likes', {
            method: 'POST',
            body: JSON.stringify({ slug }),
            headers: { 'Content-Type': 'application/json' }
        });
    };

    if (count === null) return <div className="animate-pulse bg-white/10 w-32 h-12"></div>;

    return (
        <button
            onClick={handleLike}
            className="group relative flex items-center gap-4 bg-[#111] border border-white/20 px-6 py-4 hover:border-white transition-colors overflow-hidden"
        >
            <span className="font-mono text-xs uppercase tracking-widest opacity-50 group-hover:opacity-100 transition-opacity">
                Like Project
            </span>
            <div className="relative">
                <span className={clsx(
                    "font-mono text-xl font-bold transition-all duration-200 block",
                    isPumping ? "scale-150 text-orange-500 translate-y-[-2px]" : "scale-100 text-white"
                )}>
                    [{count.toString().padStart(4, '0')}]
                </span>
            </div>

            {/* Click Ripple/Flash Effect */}
            <div className={clsx(
                "absolute inset-0 bg-white mix-blend-difference pointer-events-none transition-opacity duration-300",
                isPumping ? "opacity-100" : "opacity-0"
            )} />
        </button>
    );
}
