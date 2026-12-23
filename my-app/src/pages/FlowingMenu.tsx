import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import "./FlowingMenu.css";

interface SkillItem {
    name: string;
    url: string;
}

interface MenuItemData {
    link: string;
    text: string;
    items: SkillItem[];
}

const FloatingMenu: React.FC<{
    items?: MenuItemData[];
    speed?: number;
    marqueeBgColor?: string;
}> = ({ items = [], speed = 10, marqueeBgColor = "#000" }) => {
    return (
        <nav className="menu">
            {items.map((item, idx) => (
                <MenuItem
                    key={`${item.text}-${idx}`}
                    link={item.link}
                    text={item.text}
                    items={item.items ?? []}
                    speed={speed}
                    marqueeBgColor={marqueeBgColor}
                    isFirst={idx === 0}
                />
            ))}
        </nav>
    );
};

const MenuItem: React.FC<
    MenuItemData & { speed: number; marqueeBgColor: string; isFirst: boolean }
> = ({ link, text, items, speed, marqueeBgColor, isFirst }) => {
    const itemRef = useRef<HTMLDivElement>(null);
    const marqueeInnerRef = useRef<HTMLDivElement>(null);
    const [repetitions, setRepetitions] = useState(2);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const calculate = () => {
            if (!marqueeInnerRef.current) return;
            const part = marqueeInnerRef.current.querySelector(
                ".marquee__part",
            ) as HTMLElement | null;
            if (part && part.offsetWidth > 0) {
                const nextReps =
                    Math.ceil(window.innerWidth / part.offsetWidth) + 2;
                setRepetitions((prev) => (prev === nextReps ? prev : nextReps));
            }
        };

        calculate();

        const imgs = marqueeInnerRef.current?.querySelectorAll("img") ?? [];
        const onImgLoad = () => calculate();
        imgs.forEach((img) => {
            if (!img.complete) {
                img.addEventListener("load", onImgLoad, { once: true });
                img.addEventListener("error", onImgLoad, { once: true });
            }
        });

        window.addEventListener("resize", calculate);
        return () => {
            window.removeEventListener("resize", calculate);
            imgs.forEach((img) => {
                img.removeEventListener("load", onImgLoad);
                img.removeEventListener("error", onImgLoad);
            });
        };
    }, [items]);

    useEffect(() => {
        const inner = marqueeInnerRef.current;
        if (!inner) return;
        const part = inner.querySelector(
            ".marquee__part",
        ) as HTMLElement | null;
        if (!part || part.offsetWidth <= 0) return;

        const distance = part.offsetWidth;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                inner,
                { x: 0 },
                {
                    x: -distance,
                    duration: Math.max((distance / 200) * speed, 1),
                    ease: "none",
                    repeat: -1,
                },
            );
        }, inner);

        return () => ctx.revert();
    }, [items, repetitions, speed]);

    const handleTextClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen((prev) => !prev);
    };

    const handleMarqueeClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
    };

    return (
        <div
            className={`menu__item ${isOpen ? "is-open" : ""}`}
            ref={itemRef}
            style={{ borderTop: isFirst ? "none" : "1px solid black" }}
        >
            <a
                className="menu__item-link"
                href={link}
                onClick={handleTextClick}
            >
                <span className="menu__item-text">{text}</span>

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="menu__item-arrow"
                >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
            </a>

            <div
                className="marquee"
                style={{ backgroundColor: marqueeBgColor }}
                onClick={handleMarqueeClick}
            >
                <div className="marquee__inner" ref={marqueeInnerRef}>
                    {[...Array(repetitions)].map((_, i) => (
                        <div className="marquee__part" key={i}>
                            {items.map((skill, idx) => (
                                <div key={idx} className="marquee__icon-box">
                                    <img
                                        src={skill.url}
                                        alt={skill.name}
                                        className="marquee__icon"
                                    />
                                    <span className="marquee__text">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FloatingMenu;
