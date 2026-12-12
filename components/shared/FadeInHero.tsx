import type { CSSProperties, ReactNode } from "react";

interface FadeInHeroProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
}

const DIRECTION_CLASS: Record<NonNullable<FadeInHeroProps["direction"]>, string> = {
    up: "hero-enter-up",
    down: "hero-enter-down",
    left: "hero-enter-left",
    right: "hero-enter-right",
    none: "hero-enter-none",
};

export function FadeInHero({
    children,
    className = "",
    delay = 0,
    duration = 0.5,
    direction = "up",
}: FadeInHeroProps) {
    const style = {
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
    } satisfies CSSProperties;

    return (
        <div
            className={`${DIRECTION_CLASS[direction]} ${className}`.trim()}
            style={style}
        >
            {children}
        </div>
    );
}
