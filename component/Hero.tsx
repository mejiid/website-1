'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, FileText, ChevronRight, ShieldCheck, Activity, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
            {/* Background Mesh Gradient */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-police-blue/10 to-transparent dark:from-police-blue/20" />
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-police-blue/5 blur-[100px]" />
                <div className="absolute bottom-[0%] left-[-10%] w-[500px] h-[500px] rounded-full bg-harari-gold/5 blur-[80px]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col md:flex-row items-center justify-between pb-20 pt-10 gap-12 md:gap-8">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex-1 w-full max-w-2xl z-10"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-police-blue/10 border border-police-blue/20 text-police-blue dark:bg-police-blue/20 dark:text-blue-200 text-sm font-medium mb-6"
                    >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Official Portal of the Harari People's Regional State</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6"
                    >
                        Ensuring <span className="text-police-blue dark:text-blue-400">Justice</span>, <span className="text-police-blue dark:text-blue-400">Rehabilitation</span>, and Public <span className="text-harari-gold">Safety</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-xl"
                    >
                        Dedicated to the professional management of correctional facilities and the successful reintegration of citizens through modern reform and human rights standards.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link href="/services" className="group flex items-center justify-center gap-2 px-8 py-4 bg-police-blue hover:bg-blue-900 text-white rounded-xl shadow-lg shadow-police-blue/30 transition-all hover:shadow-xl hover:-translate-y-1 font-semibold text-lg">
                            Public Services
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <Link href="/reports" className="group flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-white/20 transition-all font-medium text-lg backdrop-blur-sm">
                            <FileText className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                            Transparency & Reports
                        </Link>
                    </motion.div>

                    {/* Trust Indicators / Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-12 flex items-center gap-8 text-sm text-gray-500 dark:text-gray-400"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span>System Operational</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Secure Portal</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right Content - Visual Element / Bento Gridish */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 w-full max-w-xl relative"
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-police-blue/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-harari-gold/10 rounded-full blur-3xl -z-10"></div>

                    {/* Main Glass Card */}
                    <div className="relative bg-white/40 dark:bg-gray-900/40 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-3xl p-6 shadow-2xl">

                        {/* Header of the Card */}
                        <div className="flex items-center justify-between mb-6 border-b border-gray-200/50 dark:border-gray-700/50 pb-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Quick Statistics</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Overview</p>
                            </div>
                            <div className="p-2 bg-police-blue/10 rounded-lg">
                                <Activity className="w-6 h-6 text-police-blue dark:text-blue-400" />
                            </div>
                        </div>

                        {/* Grid Items */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Stat Item 1 */}
                            <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-xl border border-white/50 dark:border-white/5 hover:border-police-blue/30 transition-colors group">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                                        <Users className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">+12%</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">Active</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-police-blue transition-colors">Rehabilitation Programs</p>
                            </div>

                            {/* Stat Item 2 */}
                            <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-xl border border-white/50 dark:border-white/5 hover:border-police-blue/30 transition-colors">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">Updated</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">24</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Reports Published</p>
                            </div>

                            {/* Stat Item 3 - Full Width */}
                            <div className="sm:col-span-2 bg-gradient-to-r from-police-blue to-blue-900 p-5 rounded-xl shadow-lg relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <ShieldCheck className="w-24 h-24" />
                                </div>
                                <div className="relative z-10">
                                    <h4 className="text-white font-bold text-lg mb-1">Community Safety</h4>
                                    <p className="text-blue-200 text-sm mb-3">Report incidents securely through our portal.</p>
                                    <button className="text-xs font-bold uppercase tracking-wider text-white bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                                        Access Portal <ChevronRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Elements (Subtle Animations) */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 hidden md:block"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-harari-gold flex items-center justify-center text-white font-bold">
                                H
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">Harari Region</p>
                                <p className="text-xs text-gray-500">Official Service</p>
                            </div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
