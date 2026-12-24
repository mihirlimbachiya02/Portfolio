import { useEffect, useRef } from "react";
import {motion, useSpring, useMotionValue, useScroll, useTransform, MotionValue,
} from "framer-motion";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

//Hero picture
import heroPhoto from "../assets/DesktopHeroPic/Optimize 1 black.png";
import heroPhotoMobile from "../assets/MobileHeroPic/Black nobg 2.png";

// Components
import About from "./About";
import SplashCursor from "../components/SplashCursor";
import SelectedWorks from "./SelectedWorks";
import VectorBridge from "./VectorBridge";
import Footer from "./Footer";
import Contact from "./Contact";
import Testimonial from "./Testimonial";
import Navigation from "../components/Navigation";

//Links
const EMAIL = import.meta.env.VITE_EMAIL || "";
const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || "";
const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL || "";
const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL || "";

const CursorFollower = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = {damping: 20, stiffness: 100, mass: 0.8};
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            mouseX. set(e.clientX - 12);
            mouseY.set(e.clientY - 12);
        };
        window. addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [mouseX, mouseY]);
    return (
        <motion.div 
        className="fixed top-0 left-0 w-6 h-6 bg-gray-400/50 rounded-full pointer-events-none z-[9999] hidden lg:block backdrop-blur-[1px]"
        style={{x, y}}></motion.div>
    );
};

const BrandLogo = ({ opacity }: { opacity: MotionValue<number> }) => (
    <motion.div
        style={{ opacity }}
        className="fixed top-6 left-6 md:top-8 md:left-10 z-50 mix-blend-difference pointer-events-none"
    >
        <h1 className="font-sans font-black text-2xl md:text-4xl tracking-tighter text-white flex items-start">
            MIHIR
            <span className="text-xs md:text-lg font-medium ml-1 -mt-1 md:-mt-2">
                ®
            </span>
        </h1>
    </motion.div>
);

const AvailabliltyBadge = () => (
    <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute z-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 pointer-events-none"
        style={{ top: "2.25rem" }}
    >
        <span className="relative flex h-1 w-1 5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400"></span>
        </span>
        <span className="font-sans font-black text-[9px] tracking-[0.25em] uppercase text-white">
            Available for work
        </span>
    </motion.div>
);

{/*Social Media links*/}
const SocialStrip = () =>{
    const socials = [
        GITHUB_URL && { label: "Github", icon: Github, href: GITHUB_URL },
        LINKEDIN_URL && {label: "LinkedIn", icon: Linkedin,href: LINKEDIN_URL},
        INSTAGRAM_URL && {label: "Instagram", icon: Instagram, href: INSTAGRAM_URL},
        EMAIL && { label: "Email", icon: Mail, href: `mailto:${EMAIL}` },
    ].filter(Boolean) as { label: string; icon: typeof Github; href: string }[];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute z-20 hidden md:flex flex-col item-center"
            style={{
                right: "64px",
                top: "112px",
                bottom: "194px",
                justifyContent: "center",
                gap: "1rem",
            }}
        >
            <span className="w-[1px] h-8 bg-white/30 flex-shrink-0"></span>
            {socials.map(({ label, href }) => (
                <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    title={label}
                    className="group flex-shrink-0"
                    style={{
                        writingMode: "vertical-rl",
                        textOrientation: "mixed",
                    }}
                >
                    <span className="font-sans font-black text-[10px] tracking-[0.22em] uppercase group-hover:opacity-100 transition-opacity duration-300 text-white">
                        {label}
                    </span>
                </a>
            ))}
            <span className="w-[1px] h-8 bg-white/30 flex-shrink-0"></span>
        </motion.div>
    );
};

{/*Desktop Rotating Get in touch Wheel*/}
const SpinningCTA = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute md:z-30 hidden md:flex item-center justify-center "
        style={{ bottom: "4rem", right: "4rem" }}
    >
        <style>{`
        @keyframes ctaSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .cta-ring { animation: ctaSpin var(--cta-spin-duration, 10s) linear infinite; transform-origin: center; }
        .cta-wrap:hover .cta-ring { --cta-spin-duration: 3s; }
        .cta-wrap { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .cta-wrap:hover { transform: scale(1.08); }
    `}</style>
        <a
            href="#contact"
            className="cta-wrap group relative flex items-center justify-center w-[130px] h-[130px]"
            aria-label="Get in touch"
        >
            <svg
                viewBox="0 0 130 130"
                className="absolute inset-0 w-full h-full pointer-events-none"
            >
                <circle
                    cx="65"
                    cy="65"
                    r="62"
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1.5"
                />
            </svg>
            <svg
                viewBox="0 0 130 130"
                className="cta-ring absolute inset-0 w-full h-full pointer-events-none"
            >
                <defs>
                    <path
                        id="cta-circle-path"
                        d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
                    />
                </defs>
                <text
                    fill="rgba(255,255,255,1)"
                    fontSize="8.5"
                    fontFamily="'Inter', sans-serif"
                    fontWeight="900"
                    letterSpacing="4"
                >
                    <textPath href="#cta-circle-path">
                        GET IN TOUCH · GET IN TOUCH · GET IN TOUCH ·&nbsp;
                    </textPath>
                </text>
            </svg>
            <span
                className="absolute inset-4 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform duration-500 ease-in-out"
                style={{ transformOrigin: "center" }}
            />
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="relative z-10 w-6 h-6 text-white group-hover:text-black"
                style={{ transition: "color 0.3s ease" }}
            >
                <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
        </a>
    </motion.div>
);

{/*Social Media Link for Mobile*/}
const MobileSocialStrip = () => {
    const socials = [
        GITHUB_URL && { label: "Github", icon: Github, href: GITHUB_URL },
        LINKEDIN_URL && {label: "LinkedIn", icon: Linkedin, href: LINKEDIN_URL},
        INSTAGRAM_URL && {label: "Instagram", icon: Instagram,href: INSTAGRAM_URL},
        EMAIL && { label: "Email", icon: Mail, href: `mailto:${EMAIL}` },
    ].filter(Boolean) as { label: string; icon: typeof Github; href: string }[];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6"
        >
            {socials.map(({ label, icon: Icon, href }) => (
                <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="text-white hover:opacity-75 transition-opacity duration-300 block"
                >
                    <Icon size={18} strokeWidth={2.5} />
                </a>
            ))}
        </motion.div>
    );
}

const Index = () => {
    const footerContainerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: footerContainerRef,
        offset: ["start end", "end end"]
    });

    const footerY = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);
    const logoOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
    
    return (
        <div className="min-h-screen relative bg-black selection:bg-white selection:text-black">
            <BrandLogo opacity={logoOpacity} />
            <CursorFollower />
            <Navigation />
            <div className="fixed inset-0 bg-white text-black">
                <About />
            </div>
            <section className="relative h-screen bg-black flex flex-col px-6 py-12 md:px-16 md:py-16 z-20 overflow-hidden">
                <AvailabliltyBadge />
                <SocialStrip />
                <SpinningCTA />
                <div className="hidden lg:block">
                    <SplashCursor />
                </div>

                {/* Desktop only, Hero pic */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, x: "-50%", y: "-50%" }}
                    animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                    transition={{
                        duration: 0.7,
                        delay: 0.25,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="hidden lg:block absolute z-10 top-1/2 left-[64%] xl:left-[66%] w-[280px] xl:w-[380px] aspect-[4/5] max-h-[64vh] p-2 rounded-[2.5rem] border border-white/10 bg-white/[0.02] backdrop-blur-sm shadow-[0_0_60px_rgba(255,255,255,0.04)] pointer-events-none"
                >
                    <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                        <img
                            src={heroPhoto}
                            alt="Mihir Limbachiya"
                            className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
                    </div>
                </motion.div>

                {/* MOBILE-ONLY PNG portrait (hidden on desktop) */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.2,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="lg:hidden absolute z-10 top-[5%] left-[18%] -translate-x-1/2 w-[250px] sm:w-[270px] h-[38vh] flex items-end justify-center pointer-events-none"
                >
                    <img
                        src={heroPhotoMobile}
                        alt="Mihir Limbachiya"
                        className="w-full h-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black to-transparent" />
                </motion.div>

                <div className="h-[32px] w-full md:hidden"></div>
                <div className="flex-1 flex flex-col items-end justify-center md:hidden pr-0 z-10 pointer-events-none">
                    <div className="pointer-events-auto">
                        <MobileSocialStrip />
                    </div>
                </div>
                <div className="z-10 mt-auto mb-6 md:mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="w-fit"
                    >
                        {/*heading*/}
                        <h1 className="font-sans font-bold text-7xl md:text-8xl lg:text-[9rem] xl:text-[7rem] leading-[0.85] tracking-tighter text-white uppercase text-left">
                            Driven
                            <span className="block text-[5.25rem] md:text-[7rem] lg:text-[11.5rem] xl:text-[14rem] 2xl:text-[8rem] leading-[0.85]">
                                by {/*Data*/} Logic
                            </span>
                        </h1>
                    </motion.div>
                </div>

                <div className="z-10 grid grid-cols-1 md:grid-cols-12 w-full gap-4 mb-6 md:mb-0">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.4,
                            ease: "easeOut",
                        }}
                        className="col-span-1 md:col-span-5 lg:col-span-4"
                    >
                        <div className="w-12 h-[2px] bg-white mb-6 md:hidden"></div>

                        {/*Heading Lines*/}
                        <p className="font-sans text-xs md:text-sm font-medium text-white leading-relaxed tracking-wide uppercase text-left">
                            {/*DESIGNING RELIABLE DATABASES, ANALYZING COMPLEX
                            DATA, AND BUILDING FULL-STACK WEB APPLICATIONS. I AM
                            A B.TECH COMPUTER SCIENCE STUDENT FOCUSED ON TURNING
                            IDEAS INTO LIVE, DEPLOYED PRODUCTS. MY WORK COMBINES
                            MONGODB, MYSQL, PYTHON, REACT, AND NODE.JS TO CREATE
                            CLEAN, SCALABLE, AND USER-FRIENDLY SOLUTIONS.*/}
                            ENGINEERING CLEAN, FULL-STACK WEB APPLICATIONS THAT
                            TURN COMPLEX REQUIREMENTS INTO RELIABLE,
                            USER-FRIENDLY PRODUCTS. WITH A STRONG FOUNDATION IN
                            COMPUTER SCIENCE, I BUILD RESPONSIVE FRONTENDS,
                            SECURE REST APIS, AND STRUCTURED BACKEND SYSTEMS
                            ACROSS REACT, NODE.JS, EXPRESS, PYTHON, MONGODB, AND
                            MYSQL.
                        </p>
                    </motion.div>
                </div>

                {/* Mobile-only Get in Touch pinned to the bottom of the hero */}
                <a
                    href="#contact"
                    className="md:hidden mt-auto group relative overflow-hidden border border-white/30 px-5 py-3 flex items-center justify-between gap-3 hover:border-white transition-colors duration-500 w-full z-20"
                >
                    <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></span>
                    <span className="relative font-sans font-black text-[10px] tracking-[0.25em] uppercase text-white group-hover:text-black transition-colors duration-300 z-10">
                        Get in Touch
                    </span>
                    <svg
                        className="relative w-3 h-3 text-white group-hover:text-black transition-colors duration-300 z-10"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    >
                        <path d="M1 6h10M6 1l5 5-5 5" />
                    </svg>
                </a>
            </section>

            {/*Content*/}
            <div className="relative z-20 w-full bg-transparent">
                <div
                    id="about"
                    className="h-screen w-full pointer-events-none"
                />

                <div id="work" className="bg-black text-white relative z-20">
                    <SelectedWorks />
                </div>

                <div className="bg-white text-black relative z-20">
                    <VectorBridge />
                </div>

                <div className="bg-black text-white relative z-20 min-h-[108vh] flex flex-col justify-center pb-36">
                    <Testimonial />
                </div>

                <div
                    id="contact"
                    className="min-h-screen w-full bg-white text-black border-t border-black/10 font-sans px-4 md:px-8 lg:px-12 py-12 lg:py-0 overflow-hidden flex items-center justify-center relative"
                >
                    <Contact />
                </div>
            </div>
            <div
                ref={footerContainerRef}
                className="relative z-0 h-screen w-full overflow-hidden"
            >
                <motion.div style={{ y: footerY }} className="h-full w-full">
                    <Footer />
                </motion.div>
            </div>
        </div>
    );
}

export default Index;