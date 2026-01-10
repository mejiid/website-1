"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
    FileText,
    AlertTriangle,
    Receipt,
    Users,
    Search,
    ArrowRight,
    ShieldAlert,
    Gavel,
    BadgeCheck,
    type LucideIcon,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utility ---
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- Types ---
interface Service {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    category: "Administrative" | "Emergency" | "Community" | "Legal";
}

// --- Constants ---
const PRIMARY_NAVY = "#002147"; // Midnight Navy
const ACCENT_GOLD = "#C5A059"; // Harari Gold

const SERVICES: Service[] = [
    {
        id: "clearance",
        title: "Criminal Clearance",
        description: "Request official background checks and clearance certificates for employment or travel.",
        icon: BadgeCheck,
        category: "Administrative",
    },
    {
        id: "incident",
        title: "Incident Reporting",
        description: "Securely report non-emergency crimes, suspicious activities, or lost property.",
        icon: AlertTriangle,
        category: "Emergency",
    },
    {
        id: "traffic",
        title: "Traffic Services",
        description: "Pay fines, appeal tickets, or report traffic violations and road hazards.",
        icon: Receipt,
        category: "Administrative",
    },
    {
        id: "community",
        title: "Community Policing",
        description: "Connect with local officers, join neighborhood watch programs, and attend events.",
        icon: Users,
        category: "Community",
    },
    {
        id: "legal-aid",
        title: "Legal Aid Support",
        description: "Access resources for legal representation and understand your rights.",
        icon: Gavel,
        category: "Legal",
    },
    {
        id: "missing",
        title: "Missing Persons",
        description: "Report or search for missing persons within the Harari region database.",
        icon: ShieldAlert,
        category: "Emergency",
    },
    {
        id: "permits",
        title: "Event Permits",
        description: "Apply for public assembly and special event security permits.",
        icon: FileText,
        category: "Administrative",
    },
    {
        id: "tips",
        title: "Anonymous Tips",
        description: "Submit confidential information to help solve crimes without revealing your identity.",
        icon: ShieldAlert,
        category: "Emergency",
    },
];

// --- Animations ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

// --- Components ---

const ServiceCard = ({ service }: { service: Service }) => {
    return (
        <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(0, 33, 71, 0.15)" }}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-[#C5A059]/30"
        >
            {/* Decorative Gold Border Line */}
            <div className="absolute left-0 top-0 h-full w-1 bg-[#C5A059] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#002147]/5 text-[#002147] transition-colors group-hover:bg-[#002147] group-hover:text-[#C5A059]">
                    <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#002147]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{service.description}</p>
            </div>

            <div className="mt-6 flex items-center text-sm font-semibold text-[#C5A059] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span>Access Service</span>
                <ArrowRight className="ml-2 h-4 w-4" />
            </div>
        </motion.div>
    );
};

const ServiceHub = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredServices = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return SERVICES.filter(
            (s) =>
                s.title.toLowerCase().includes(query) ||
                s.description.toLowerCase().includes(query) ||
                s.category.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    return (
        <section className="bg-slate-50 px-6 py-20 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-7xl">
                {/* Header Section */}
                <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#002147] md:text-4xl">
                            Public Service <span className="text-[#C5A059]">Hub</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            Access essential police services, report incidents, and connect with
                            community safety programs securely and efficiently.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full max-w-md">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                            <Search className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search services (e.g., 'Traffic', 'Clearance')"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-700 shadow-sm transition-all focus:border-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20"
                        />
                    </div>
                </div>

                {/* Services Grid */}
                <LayoutGroup>
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredServices.length > 0 ? (
                                filteredServices.map((service) => (
                                    <ServiceCard key={service.id} service={service} />
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="col-span-full flex flex-col items-center justify-center py-20 text-center"
                                >
                                    <Search className="mb-4 h-12 w-12 text-slate-300" />
                                    <p className="text-lg font-medium text-slate-500">
                                        No services found matching &quot;{searchQuery}&quot;
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </LayoutGroup>
            </div>
        </section>
    );
};

export default ServiceHub;
