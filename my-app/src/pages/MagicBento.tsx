import React, { useEffect, useRef, useState } from "react";
import "./MagicBento.css";

const MagicBento = () => {
    return (
        <section className="w-full bg-black text-white py-32">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-24">
                    <h2 className="font-sans text-xl font-bold uppercase tracking-[0.2em]">
                        More About Me
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-40">

                    {/*about me descriptions*/}
                    <SwissItem
                        value={5}
                        suffix="+"
                        label="Projects Completed"
                        description="Full-stack web, Python, and AI-powered applications built and deployed."
                    />

                    <SwissItem
                        value={3}
                        suffix="+"
                        label="Live Deployments"
                        description="Production apps shipped across Vercel, Render, and MongoDB Atlas."
                    />

                    <SwissItem
                        value={7}
                        suffix="+"
                        label="Certifications"
                        description="Modern Databases, Computer Networks, full-Stac Development, Smaet Coder and IoT."
                    />

                    <SwissItem
                        value={8}
                        suffix="+"
                        label="Concepts"
                        description="DBMS, OOPs, Operating Systems, Computer Networks, System Design, AWS, REST APIs,  and DSA fundamentals."
                    />
                </div>
            </div>
        </section>
    );
};

interface SwissItemProps {
    value: number;
    suffix: string;
    label: string;
    description: string;
}

const SwissItem: React.FC<SwissItemProps> = ({
    value,
    suffix,
    label,
    description,
}) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const animateCount = () => {
            const duration = 1200;
            const startTime = performance.now();

            const update = (now: number) => {
                const progress = Math.min((now - startTime) / duration, 1);
                setCount(Math.floor(progress * value));

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            };
            requestAnimationFrame(update);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    animateCount();
                }
            },
            { threshold: 0.4 },
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={ref} className="flex flex-col items-start">
            {/* label */}
            <span className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-white">
                {label}
            </span>

            {/* number */}
            <h3 className="mb-6 font-sans text-8xl md:text-9xl font-bold tracking-tight leading-none">
                {count.toLocaleString()}
                {suffix}
            </h3>

            {/* description */}
            <p className="max-w-sm font-sans text-base leading-6 text-white/65">
                {description}
            </p>
        </div>
    );
};

export default MagicBento;
