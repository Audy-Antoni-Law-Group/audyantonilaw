"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    distance?: number;
    once?: boolean;
}

function getInitialOffset(
    direction: FadeInProps["direction"],
    distance: number,
): { x?: number; y?: number } {
    switch (direction) {
        case "up":
            return { y: distance };
        case "down":
            return { y: -distance };
        case "left":
            return { x: distance };
        case "right":
            return { x: -distance };
        default:
            return {};
    }
}

export default function FadeIn({
    children,
    className = "",
    delay = 0,
    duration = 0.55,
    direction = "up",
    distance = 24,
    once = true,
}: FadeInProps) {
    return (
        <m.div
            initial={{
                opacity: 0,
                ...getInitialOffset(direction, distance),
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{ once, margin: "0px 0px -60px 0px", amount: "some" }}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            className={className}
        >
            {children}
        </m.div>
    );
}

interface FadeInStaggerProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
}

export function FadeInStagger({
    children,
    className = "",
    staggerDelay = 0.1,
}: FadeInStaggerProps) {
    return (
        <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -60px 0px", amount: "some" }}
            variants={{
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </m.div>
    );
}

export function FadeInStaggerItem({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <m.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.5,
                        ease: [0.25, 0.1, 0.25, 1],
                    },
                },
            }}
            className={className}
        >
            {children}
        </m.div>
    );
}
