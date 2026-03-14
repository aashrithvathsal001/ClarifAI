"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Chromatic Nebula Palette: lavender, ice blue, violet, pale lilac, deep blue
const CHROMATIC_PALETTE = [
    { r: 230, g: 230, b: 250 }, // Lavender
    { r: 160, g: 232, b: 175 }, // Ice Blue/Minty
    { r: 138, g: 43, b: 226 },  // Violet
    { r: 200, g: 162, b: 200 }, // Pale Lilac
    { r: 0, g: 0, b: 139 },     // Deep Blue
];

function getRandomColor() {
    return CHROMATIC_PALETTE[Math.floor(Math.random() * CHROMATIC_PALETTE.length)];
}

class Particle {
    x: number;
    y: number;
    baseX: number;
    baseY: number;
    size: number;
    mass: number;
    opacity: number;
    vx: number;
    vy: number;
    baseOp: number;
    glow: number;
    angle: number;
    speed: number;
    color: { r: number; g: number; b: number };

    constructor(width: number, height: number, forceColor?: { r: number; g: number; b: number }) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.8 + 0.4;
        this.mass = this.size;
        this.baseOp = Math.random() * 0.55 + 0.15;
        this.opacity = this.baseOp;
        this.vx = 0;
        this.vy = 0;
        this.glow = 0;

        // Ambient drift parameters
        this.angle = Math.random() * Math.PI * 2;
        this.speed = (Math.random() * 0.2) + 0.05;

        // Chromatic assignment
        this.color = forceColor || getRandomColor();
    }

    update(
        width: number,
        height: number,
        mouseX: number,
        mouseY: number,
        mouseVx: number,
        mouseVy: number
    ) {
        // 1. Organic Ambient Drift
        this.angle += 0.01 * (Math.random() > 0.5 ? 1 : -1);
        this.vx += Math.cos(this.angle) * this.speed * 0.05;
        this.vy += Math.sin(this.angle) * this.speed * 0.05;

        // 2. Mouse Interaction
        let dx = mouseX - this.x;
        let dy = mouseY - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        const pullRadius = 320;
        const repelRadius = 45;
        const swipeRadius = 180;

        if (distance < pullRadius && distance > 0) {
            if (distance < repelRadius) {
                // Repulsion
                let force = (repelRadius - distance) / repelRadius;
                this.vx -= (dx / distance) * force * 2;
                this.vy -= (dy / distance) * force * 2;
            } else {
                // Attraction (Gravity)
                let force = ((pullRadius - distance) / pullRadius) * 0.6;
                this.vx += (dx / distance) * force * (1 / this.mass);
                this.vy += (dy / distance) * force * (1 / this.mass);
            }
        }

        // Swipe velocity transfer
        if (distance < swipeRadius) {
            let swipeForce = (swipeRadius - distance) / swipeRadius;
            this.vx += mouseVx * swipeForce * 0.05;
            this.vy += mouseVy * swipeForce * 0.05;
        }

        // Apply velocity
        this.x += this.vx;
        this.y += this.vy;

        // Fluid Friction
        this.vx *= 0.92;
        this.vy *= 0.92;

        // Glow calculation based on speed
        const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        this.glow = Math.min(1, currentSpeed * 0.2);
        this.opacity = Math.min(1, this.baseOp + this.glow);

        // Screen wrap
        if (this.x > width + 10) this.x = -10;
        if (this.x < -10) this.x = width + 10;
        if (this.y > height + 10) this.y = -10;
        if (this.y < -10) this.y = height + 10;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        const { r, g, b } = this.color;

        if (this.glow > 0.1) {
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
            ctx.shadowBlur = this.glow * 10;
            ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.8)`;
        } else {
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
            ctx.shadowBlur = 0;
        }

        ctx.fill();
    }
}

export function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const particleCount = 140;
        let particles: Particle[] = [];

        // Mouse state
        let mouse = {
            x: -1000,
            y: -1000,
            vx: 0,
            vy: 0,
            lastX: -1000,
            lastY: -1000,
        };

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(width, height));
        }

        const onResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        const onMouseMove = (e: MouseEvent) => {
            mouse.lastX = mouse.x;
            mouse.lastY = mouse.y;
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.vx = mouse.x - mouse.lastX;
            mouse.vy = mouse.y - mouse.lastY;
        };

        // Chromatic Burst effect on click
        const onClick = (e: MouseEvent) => {
            const burstCount = 24;
            for (let i = 0; i < burstCount; i++) {
                const burstColor = getRandomColor();
                const p = new Particle(width, height, burstColor);
                p.x = e.clientX;
                p.y = e.clientY;
                const angle = (Math.PI * 2 * i) / burstCount;
                const power = Math.random() * 8 + 4;
                p.vx = Math.cos(angle) * power;
                p.vy = Math.sin(angle) * power;
                p.glow = 1;
                p.opacity = 1;
                particles.push(p);
            }

            if (particles.length > particleCount + 50) {
                particles.splice(0, burstCount);
            }
        };

        window.addEventListener("resize", onResize);
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("click", onClick);

        let animationId: number;

        const animate = () => {
            // Clear with exact Midnight Indigo to avoid alpha trailing issues
            ctx.fillStyle = "#0D0D1A";
            ctx.fillRect(0, 0, width, height);

            // Decay mouse velocity
            mouse.vx *= 0.9;
            mouse.vy *= 0.9;

            for (let i = 0; i < particles.length; i++) {
                particles[i].update(width, height, mouse.x, mouse.y, mouse.vx, mouse.vy);
                particles[i].draw(ctx);
            }

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", onResize);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("click", onClick);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 w-full h-full bg-[#0D0D1A] overflow-hidden">

            {/* Deep Purple Top-Left Aurora */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.15, 0.25, 0.15],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-[#4A148C] blur-[80px] pointer-events-none mix-blend-screen"
            />

            {/* Teal-Blue Bottom-Right Aurora */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-[#006064] blur-[80px] pointer-events-none mix-blend-screen"
            />

            {/* Magenta Center Aurora */}
            <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.08, 0.15, 0.08],
                }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[20%] left-[25%] w-[40vw] h-[40vw] rounded-full bg-[#880E4F] blur-[70px] pointer-events-none mix-blend-screen"
            />

            {/* Interactive Chromatic Particle Field */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
            />
        </div>
    );
}
