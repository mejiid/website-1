"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Shield, BookOpen, Scale, HeartHandshake, UserCheck } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utility ---
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- Constants ---
// Swapped to Light Theme Constants
const PRIMARY_LIGHT = "#F9FAFB"; // Very light gray/white base
const TEXT_MAIN = "#111827"; // Gray 900
const TEXT_MUTED = "#4B5563"; // Gray 600
const ACCENT_GOLD = "#C5A059"; // Harari Gold (Unchanged)

const CORE_VALUES = [
    {
        id: "justice",
        title: "Justice",
        icon: Scale,
        desc: "Upholding the rule of law with absolute impartiality.",
    },
    {
        id: "rehab",
        title: "Rehabilitation",
        icon: HeartHandshake,
        desc: "Transforming lives through structured reform programs.",
    },
    {
        id: "discipline",
        title: "Discipline",
        icon: UserCheck,
        desc: "Maintaining order through rigorous professional standards.",
    },
    {
        id: "rights",
        title: "Human Rights",
        icon: Shield,
        desc: "Protecting the dignity of every individual in our care.",
    },
];

// --- Components ---

/**
 * Noise Texture Overlay (Light Mode Adaptation)
 * - Uses a dark noise pattern at very low opacity to create texture on light backgrounds.
 */
const NoiseOverlay = () => {
    return (
        <motion.div
            className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.03] mix-blend-multiply"
            animate={{ opacity: [0.02, 0.04, 0.02] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
            }}
        />
    );
};

const SectionHeading = () => {
    const text = "Sovereign Sophistication";
    const letters = Array.from(text);

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
        },
    };

    return (
        <motion.h2
            className="mb-12 text-center text-4xl font-light tracking-wider text-gray-900 md:text-5xl lg:text-6xl"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            {letters.map((letter, index) => (
                <motion.span variants={child} key={index}>
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.h2>
    );
};

const BentoGrid = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const yMission = useTransform(scrollYProgress, [0, 1], [50, -50]);
    const yHeritage = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <div ref={ref} className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Mission Block (60%) */}
            <motion.div
                style={{ y: yMission }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative col-span-1 flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[2.5rem] border border-gray-200 bg-white p-8 shadow-xl shadow-gray-200/50 lg:col-span-7 lg:p-12"
            >
                <NoiseOverlay />

                {/* Animated Gradient Blob (Subtle Light Gold) */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C5A059]/10 blur-[80px] transition-opacity duration-700 group-hover:opacity-75" />

                <div className="relative z-10">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C5A059]/30 bg-[#C5A059]/10 shadow-[0_0_15px_rgba(197,160,89,0.1)]">
                        <Shield className="h-8 w-8 text-[#C5A059]" />
                    </div>
                    <h3 className="mb-4 text-3xl font-medium text-gray-900 md:text-4xl">
                        Reforming Justice <br />
                        <span className="text-[#C5A059]">Through Integrity</span>
                    </h3>
                    <p className="max-w-lg text-lg leading-relaxed text-gray-600">
                        We are dedicated to upholding the highest standards of correctional
                        service. Our mission is to ensure public safety while fostering an
                        environment of rehabilitation, discipline, and respect for human dignity.
                    </p>
                </div>

                <div className="relative z-10 mt-8 flex items-center gap-4 text-sm font-medium uppercase tracking-widest text-[#C5A059]">
                    <div className="h-px w-12 bg-[#C5A059]/50" />
                    Mission Statement
                </div>
            </motion.div>

            {/* Heritage Block (40%) */}
            <motion.div
                style={{ y: yHeritage }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative col-span-1 flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[2.5rem] border border-white/40 bg-gray-50 p-8 shadow-lg lg:col-span-5 lg:p-12"
            >
                <NoiseOverlay />
                {/* Background Gradient for depth */}
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-200/50 via-transparent to-transparent" />

                {/* Glassmorphism content */}
                <div className="relative z-10 translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
                    <div className="mb-4 flex items-center gap-3 text-[#C5A059]">
                        <BookOpen className="h-6 w-6" />
                        <span className="text-sm font-bold uppercase tracking-widest">
                            Legacy
                        </span>
                    </div>
                    <h3 className="mb-3 text-2xl font-medium text-gray-900">
                        Honoring Harari Heritage
                    </h3>
                    <p className="text-gray-600">
                        Rooted in the rich history of the region, our institution stands as a
                        symbol of resilience and evolution, bridging traditional values with
                        modern correctional excellence.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

const CoreValueCard = ({ item }: { item: typeof CORE_VALUES[0] }) => {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            className="group relative flex flex-col items-center p-8 text-center"
        >
            {/* Hover Background Fade */}
            <motion.div
                className="absolute inset-0 rounded-3xl bg-[#C5A059]/5"
                initial={{ opacity: 0 }}
                variants={{
                    hover: {
                        opacity: 1,
                        transition: { duration: 0.3 },
                    },
                }}
            />

            {/* Border Drawing Effect */}
            <motion.div
                className="absolute inset-0 rounded-3xl border border-[#C5A059]"
                initial={{ pathLength: 0, opacity: 0 }}
                variants={{
                    hover: {
                        pathLength: 1,
                        opacity: 1,
                        transition: { duration: 0.8, ease: "easeInOut" },
                    },
                }}
                style={{ opacity: 0 }} // Start invisible
            />

            <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-gray-200 transition-transform duration-300 group-hover:scale-110 group-hover:ring-[#C5A059]/60">
                <item.icon className="h-7 w-7 text-[#C5A059]" />
            </div>

            <h4 className="relative z-10 mb-3 text-xl font-semibold text-gray-900 group-hover:text-[#C5A059] transition-colors">
                {item.title}
            </h4>
            <p className="relative z-10 text-sm leading-relaxed text-gray-600">
                {item.desc}
            </p>
        </motion.div>
    );
};

const Aboutus = () => {
    // Slight spring for viewport entrance
    const springTransition = {
        type: "spring" as const,
        stiffness: 100,
        damping: 20
    }

    return (
        <section className="relative w-full overflow-hidden bg-[#F9FAFB] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            {/* Background Ambience */}
            <div className="fixed left-0 top-0 h-full w-full opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C5A059]/10 via-white to-white" />

            <div className="relative mx-auto max-w-7xl">
                <SectionHeading />

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={springTransition}
                    viewport={{ once: true, amount: 0.2 }}
                    className="mb-16"
                >
                    <BentoGrid />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, ease: "linear" }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {CORE_VALUES.map((item) => (
                        <CoreValueCard key={item.id} item={item} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Aboutus;
