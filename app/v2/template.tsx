'use client';

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function V2Template({ children }: { children: React.ReactNode }) {
    // We use template to ensure animation runs on every route change within /v2/

    return (
        <>
            {/* The Shutter Overlay */}
            <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col md:flex-row h-screen w-screen">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="flex-1 bg-black animate-shutter-reveal"
                        style={{
                            animationDelay: `${i * 0.05}s`
                        }}
                    />
                ))}
            </div>

            {children}
        </>
    );
}
