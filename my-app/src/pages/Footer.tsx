import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EMAIL = import.meta.env.VITE_EMAIL || "";
const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL || "";
const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || "";

const Footer = () => {
    const footerRef = useRef<HTMLElement>(null);
    const [timeIST, setTimeIST] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const formatted = new Intl.DateTimeFormat("en-IN", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
            }).format(new Date());
            setTimeIST(formatted);
        };

        updateTime();
        const id = setInterval(updateTime, 1000);
        return () => clearInterval(id);
    }, []);

    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end 92%"],
    });

    const textScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
    const textOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
    const textY = useTransform(scrollYProgress, [0, 1], [18, 0]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.08,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 12 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
            },
        },
    };

    return (
        <footer
            ref={footerRef}
            id="footer"
            className="scroll-mt-28 bg-[#050505] text-white font-sans border-t border-white/20 min-h-dvh flex flex-col justify-between pt-28 md:pt-20"
        >
            {/* Top Editorial Band */}
            <motion.div
                className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
            >
                {/* CTA + Live Status Row */}
                {/* CTA + Live Status Row */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 pb-8 pr-[calc(4.75rem+env(safe-area-inset-right))] md:pr-0 border-b border-white/15"
                >
                    <div className="space-y-2 min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                            Have a project or role in mind?
                        </p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-[1.05] md:leading-none">
                            Let&apos;s build something{" "}
                            <br className="md:hidden" />
                            <span className="text-white/45">meaningful</span>
                        </h2>
                    </div>

                    <div className="flex flex-row items-center justify-between md:justify-start w-full md:w-auto gap-2.5 md:gap-4 text-[11px] font-bold uppercase tracking-[0.2em]">
                        <div className="flex items-center gap-2 border border-white/15 px-3 py-1.5 text-white/85 whitespace-nowrap">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Available 2026</span>
                        </div>
                        {timeIST && (
                            <div className="border border-white/15 px-3 py-1.5 text-white/55 tabular-nums whitespace-nowrap">
                                IST · {timeIST}
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Divided 4-Column Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/15">
                    {/* Column 1: Identification */}
                    <motion.div
                        variants={itemVariants}
                        className="py-10 lg:py-12 sm:pr-8 lg:border-r border-b lg:border-b-0 border-white/15 flex flex-col gap-3"
                    >
                        <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45 mb-1.5">
                            Identification
                        </h3>
                        <p className="text-base md:text-lg font-semibold uppercase tracking-wide text-white">
                            Mihir Limbachiya
                        </p>
                        <p className="text-sm uppercase tracking-wide text-white/65 leading-relaxed">
                            Full Stack Developer
                        </p>
                    </motion.div>

                    {/* Column 2: Channels */}
                    <motion.div
                        variants={itemVariants}
                        className="py-10 lg:py-12 sm:pl-8 lg:px-8 lg:border-r border-b lg:border-b-0 border-white/15 flex flex-col gap-3"
                    >
                        <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45 mb-1.5">
                            Channels
                        </h3>
                        <div className="flex flex-col gap-3">
                            <a
                                href={EMAIL ? `mailto:${EMAIL}` : "#contact"}
                                className="group text-sm font-medium uppercase tracking-widest text-white/85 hover:text-white transition-colors w-fit flex items-center gap-1.5"
                            >
                                Email
                                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                    ↗
                                </span>
                            </a>
                            <a
                                href={LINKEDIN_URL || "#contact"}
                                target={LINKEDIN_URL ? "_blank" : undefined}
                                rel={
                                    LINKEDIN_URL ?
                                        "noopener noreferrer"
                                    :   undefined
                                }
                                className="group text-sm font-medium uppercase tracking-widest text-white/85 hover:text-white transition-colors w-fit flex items-center gap-1.5"
                            >
                                LinkedIn
                                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                    ↗
                                </span>
                            </a>
                            <a
                                href={GITHUB_URL || "#contact"}
                                target={GITHUB_URL ? "_blank" : undefined}
                                rel={
                                    GITHUB_URL ?
                                        "noopener noreferrer"
                                    :   undefined
                                }
                                className="group text-sm font-medium uppercase tracking-widest text-white/85 hover:text-white transition-colors w-fit flex items-center gap-1.5"
                            >
                                GitHub
                                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                    ↗
                                </span>
                            </a>
                        </div>
                    </motion.div>

                    {/* Column 3: Index */}
                    <motion.div
                        variants={itemVariants}
                        className="py-10 lg:py-12 sm:pr-8 lg:px-8 lg:border-r border-b sm:border-b-0 border-white/15 flex flex-col gap-3"
                    >
                        <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45 mb-1.5">
                            Index
                        </h3>
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "About", href: "#about" },
                                { label: "Selected Works", href: "#work" },
                                { label: "Contact", href: "#contact" },
                            ].map(({ label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="group text-sm font-medium uppercase tracking-widest text-white/85 hover:text-white transition-colors w-fit flex items-center gap-1.5"
                                >
                                    {label}
                                    <span className="inline-block opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                                        →
                                    </span>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 4: Back to Top */}
                    <motion.div
                        variants={itemVariants}
                        className="py-10 lg:py-12 sm:pl-8 lg:pl-8 flex flex-col justify-between items-start gap-6"
                    >
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-white/45 mb-1.5">
                                Navigation
                            </h3>
                            <p className="text-sm uppercase tracking-wide text-white/65">
                                Back to the beginning
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="group inline-flex items-center gap-2.5 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-colors duration-300"
                        >
                            Back to Top
                            <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                                ↑
                            </span>
                        </button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Marquee */}
            <div className="w-full border-y border-white/10 py-4 overflow-x-clip select-none my-8 md:my-auto">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 22,
                        ease: "linear",
                    }}
                    className="flex whitespace-nowrap text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-white/25"
                >
                    {[0, 1].map((i) => (
                        <span
                            key={i}
                            className="flex items-center gap-12 pr-12"
                        >
                            <span>Full-Stack Development</span>
                            <span>·</span>
                            <span>Data &amp; Systems</span>
                            <span>·</span>
                            <span>Cloud &amp; Databases</span>
                            <span>·</span>
                            <span>Backend Engineering</span>
                            <span>·</span>
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Masthead */}
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 pt-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col gap-3 select-none">
                <motion.div
                    style={{ opacity: textOpacity, scale: textScale, y: textY }}
                    className="w-full flex justify-center items-end overflow-hidden pb-1"
                >
                    <h1 className="font-sans font-black text-[20vw] lg:text-[19vw] leading-[0.86] text-white uppercase tracking-tighter flex items-start">
                        Mihir
                        <span className="text-xl md:text-4xl lg:text-6xl font-medium mt-[1.8vw] ml-1 text-white/45">
                            ®
                        </span>
                    </h1>
                </motion.div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t border-white/15 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    <span></span>
                    <span>All Rights Reserved</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
