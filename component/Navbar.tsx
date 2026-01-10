'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';

/**
 * Modern Navbar Component with Glassmorphism Design
 * 
 * Features:
 * - Apple-inspired glassmorphism UI
 * - Centered navigation links
 * - Language selection dropdown (EN/AM) on the right
 * - Responsive mobile menu
 * - Smooth animations and transitions
 * - Accessibility support (ARIA labels, keyboard navigation)
 * - Fixed positioning with scroll behavior
 */

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [language, setLanguage] = useState<'EN' | 'AM' | 'HR' | 'OR'>('EN');
    const [scrolled, setScrolled] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    // Handle scroll effect for navbar background
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;

            // Close mobile menu
            if (isMenuOpen && !target.closest('nav')) {
                setIsMenuOpen(false);
            }

            // Close language dropdown
            if (isLangOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
                setIsLangOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMenuOpen, isLangOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const selectLanguage = (lang: 'EN' | 'AM' | 'HR' | 'OR') => {
        setLanguage(lang);
        setIsLangOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Navigation links
    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/service' },
        { name: 'News', href: '/news' },
        { name: 'Contact Us', href: '/contact' },
    ];

    return (
        <>
            <nav
                className={`
          fixed top-0 left-0 right-0 z-50 
          transition-all duration-500 ease-in-out
          ${scrolled
                        ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-700/50'
                        : 'bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border-b border-transparent'
                    }
        `}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 relative">

                        {/* Left Side - Logo */}
                        <div className="flex-1 md:flex-none flex items-center justify-start h-full p-2">
                            <Link href="/" className="flex items-center">
                                <Image
                                    src="/police logo 1.svg"
                                    alt="Police Logo"
                                    width={180}
                                    height={50}
                                    className="h-12 w-auto sm:h-16 md:h-20 lg:h-16 transition-transform duration-300 hover:scale-105"
                                    priority
                                />
                            </Link>
                        </div>

                        {/* Center Navigation Links - Desktop */}
                        <div className="hidden md:flex md:items-center md:gap-1 lg:gap-2 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="
                    px-4 py-2 rounded-lg
                    text-gray-700 dark:text-gray-200
                    font-medium text-sm
                    hover:bg-gray-200/60 dark:hover:bg-gray-700/60
                    hover:text-gray-900 dark:hover:text-white
                    transition-all duration-300 ease-in-out
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                    relative
                    group
                  "
                                    aria-label={`Navigate to ${link.name}`}
                                >
                                    <span className="relative z-10">{link.name}</span>
                                    <span
                                        className="
                      absolute inset-0 rounded-lg
                      bg-gradient-to-r from-blue-500/0 to-purple-500/0
                      group-hover:from-blue-500/10 group-hover:to-purple-500/10
                      transition-all duration-300 ease-in-out
                    "
                                        aria-hidden="true"
                                    />
                                </Link>
                            ))}
                        </div>

                        {/* Right Side - Language Dropdown & Mobile Menu Button */}
                        <div className="flex items-center gap-2 flex-1 md:flex-none md:w-32 justify-end">
                            {/* Language Dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setIsLangOpen(!isLangOpen)}
                                    className="
                                        flex items-center gap-1 px-3 py-2 rounded-lg
                                        text-gray-700 dark:text-gray-200
                                        hover:bg-gray-200/50 dark:hover:bg-gray-700/50
                                        transition-all duration-300 ease-in-out
                                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                                        active:scale-95
                                    "
                                    aria-label="Open language selection menu"
                                    aria-haspopup="true"
                                    aria-expanded={isLangOpen}
                                >
                                    <Globe className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                                    <span className="font-medium text-sm">{language}</span>
                                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Dropdown Menu */}
                                {isLangOpen && (
                                    <div className="
                                        absolute right-0 mt-2 w-32 rounded-xl
                                        bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl
                                        border border-gray-200/50 dark:border-gray-700/50
                                        shadow-xl z-50 overflow-hidden
                                        animate-in fade-in zoom-in duration-200
                                    ">
                                        <button
                                            onClick={() => selectLanguage('EN')}
                                            className={`
                                                w-full text-left px-4 py-2 text-sm font-medium
                                                ${language === 'EN' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}
                                                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                                            `}
                                        >
                                            English
                                        </button>
                                        <button
                                            onClick={() => selectLanguage('AM')}
                                            className={`
                                                w-full text-left px-4 py-2 text-sm font-medium
                                                ${language === 'AM' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}
                                                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                                            `}
                                        >
                                            Amharic
                                        </button>
                                        <button
                                            onClick={() => selectLanguage('HR')}
                                            className={`
                                                w-full text-left px-4 py-2 text-sm font-medium
                                                ${language === 'HR' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}
                                                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                                            `}
                                        >
                                            Harari
                                        </button>
                                        <button
                                            onClick={() => selectLanguage('OR')}
                                            className={`
                                                w-full text-left px-4 py-2 text-sm font-medium
                                                ${language === 'OR' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}
                                                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                                            `}
                                        >
                                            Oromifa
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <div className="md:hidden">
                                <button
                                    onClick={toggleMenu}
                                    className="
                                        p-2 rounded-lg
                                        text-gray-700 dark:text-gray-200
                                        hover:bg-gray-200/50 dark:hover:bg-gray-700/50
                                        transition-all duration-300 ease-in-out
                                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                                        active:scale-95
                                    "
                                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                                    aria-expanded={isMenuOpen}
                                    aria-controls="mobile-menu"
                                >
                                    {isMenuOpen ? (
                                        <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
                                    ) : (
                                        <Menu className="w-6 h-6 transition-transform duration-300" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu - Glassmorphism Dropdown */}
                <div
                    id="mobile-menu"
                    className={`
                        md:hidden
                        overflow-hidden
                        transition-all duration-500 ease-in-out
                        ${isMenuOpen
                            ? 'max-h-screen opacity-100'
                            : 'max-h-0 opacity-0'
                        }
                    `}
                    aria-hidden={!isMenuOpen}
                >
                    <div className="
                        px-4 pt-2 pb-6 space-y-1
                        bg-white/60 dark:bg-gray-900/60
                        backdrop-blur-xl
                        border-t border-gray-200/30 dark:border-gray-700/30
                    ">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={closeMenu}
                                className="
                                    block px-4 py-3 rounded-lg
                                    text-gray-700 dark:text-gray-200
                                    font-medium text-base
                                    hover:bg-gray-200/70 dark:hover:bg-gray-700/70
                                    hover:text-gray-900 dark:hover:text-white
                                    transition-all duration-300 ease-in-out
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                                    animate-slide-in
                                "
                                style={{
                                    animationDelay: `${index * 50}ms`,
                                    animationFillMode: 'both'
                                }}
                                aria-label={`Navigate to ${link.name}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div
                    className="
                        fixed inset-0 bg-black/20 dark:bg-black/40
                        md:hidden z-40
                        backdrop-blur-sm
                        transition-opacity duration-300
                    "
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}
        </>
    );
};

export default Navbar;
