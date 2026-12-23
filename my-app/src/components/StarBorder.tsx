import React from "react";
import "./StarBorder.css";

type StarBorderProps<T extends React.ElementType> =
    React.ComponentPropsWithoutRef<T> & {
        as?: T;
        className?: string;
        classname?: string;
        children?: React.ReactNode;
        color?: string | string[];
        speed?: React.CSSProperties["animationDuration"];
    };

const StarBorder = <T extends React.ElementType = "button">({
    as,
    className = "",
    classname = "",
    color = ["#ffffff", "#333333", "#ffffff"],
    speed = "6s",
    children,
    ...rest
}: StarBorderProps<T>) => {
    const Component = (as || "button") as React.ElementType;
    const resolvedClassName = className || classname;
    const gradientStops = Array.isArray(color) ? color.join(", ") : color;

    return (
        <Component
            className={`star-border-container ${resolvedClassName}`}
            {...(rest as React.ComponentPropsWithoutRef<T>)}
        >
            <div
                className="boder-gradient-full"
                style={{
                    background: `conic-gradient(from 0deg, transparent, ${gradientStops}, transparent)`,
                    animationDuration: speed,
                }}
            />
            <div className="inner-content">{children}</div>
        </Component>
    );
};

export default StarBorder;
