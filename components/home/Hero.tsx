import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-[70vh] flex flex-col justify-between p-6 md:p-12 z-10 mix-blend-difference text-white">
            {/* Top Bar */}
            <div className="flex justify-between items-start uppercase tracking-tighter font-medium text-sm">
                <div className="flex flex-col">
                    <h1 className="text-8xl md:text-[10rem] leading-[0.8] font-bold tracking-tighter -ml-1 md:-ml-2">
                        JOHN<br />DOE
                    </h1>
                    <span className="mt-2 font-mono text-sm opacity-60 tracking-widest uppercase">
                        Visual Artist & Photographer
                    </span>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <span className="font-mono text-xs opacity-60">( 2026 )</span>
                    <nav className="hidden md:block">
                        <ul className="flex flex-col items-end gap-1 text-sm lowercase font-medium">
                            <li><Link href="/" className="hover:underline decoration-1 underline-offset-4">Index</Link></li>
                            <li><Link href="/about" className="hover:underline decoration-1 underline-offset-4 opacity-60 hover:opacity-100">Profile</Link></li>
                            <li><Link href="/contact" className="hover:underline decoration-1 underline-offset-4 opacity-60 hover:opacity-100">Contact</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Bottom Text */}
            <div className="max-w-xl mt-auto">
                <p className="text-xl md:text-3xl leading-tight font-light tracking-tight">
                    Selected works focusing on lighting, <br />
                    composition, and the silence in between.
                </p>
            </div>
        </section>
    );
}
