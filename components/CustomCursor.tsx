"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Exact immediate tracking for the center dot
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        // Check hover states on interactive elements
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "BUTTON" ||
                target.tagName === "A" ||
                target.tagName === "INPUT" ||
                target.closest("button") ||
                target.closest("a") ||
                target.classList.contains("interactive")
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);
        window.addEventListener("mouseenter", handleMouseEnter);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("mouseenter", handleMouseEnter);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    // Springer config for the lagging ring (simulating lerp factor 0.1)
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        cursorX.set(mousePos.x);
        cursorY.set(mousePos.y);
    }, [mousePos, cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Small dot (immediate follow) */}
            <div
                className="fixed top-0 left-0 w-1 h-1 bg-purple-200 rounded-full pointer-events-none z-[100] shadow-[0_0_8px_rgba(233,213,255,0.8)]"
                style={{
                    transform: `translate3d(${mousePos.x - 2}px, ${mousePos.y - 2}px, 0)`
                }}
            />

            {/* Lagging ring */}
            <motion.div
                className="fixed top-0 left-0 border border-purple-400/50 rounded-full pointer-events-none z-[99] shadow-[0_0_15px_rgba(192,132,252,0.2)]"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
                animate={{
                    width: isHovering ? 52 : 36,
                    height: isHovering ? 52 : 36,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
            />
        </>
    );
}
