import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { FiMenu, FiX, FiMoon, FiSun, FiGlobe } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import logo from '../assets/logo.png';

const Header: React.FC = () => {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
    };

    const navLinks = [
        { name: t('header.home'), path: '#' },
        { name: t('header.about'), path: '#about' },
        { name: t('header.locations'), path: '#locations' },
        { name: t('header.gallery'), path: '#gallery' },
        { name: t('header.contact'), path: '#footer' },
    ];

    return (
        <header className={clsx(
            "fixed top-0 w-full z-50 transition-all duration-300",
            scrolled ? "bg-white/90 dark:bg-dark-900/90 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
        )}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Karam Gaber Academy Logo" className="h-12 w-auto object-contain" />
                    <div className="text-2xl font-bold font-sans tracking-tighter hidden sm:block">
                        <span className="text-primary">KARAM</span>
                        <span className="text-secondary ml-1">GABER</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
                    {navLinks.map((link) => (
                        <a
                            key={link.path}
                            href={link.path}
                            className="text-gray-800 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
                    {/* Language Toggle */}
                    <button
                        onClick={toggleLanguage}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
                        aria-label="Toggle Language"
                    >
                        <span className="font-bold text-sm uppercase">{i18n.language === 'en' ? 'AR' : 'EN'}</span>
                    </button>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <FiMoon className="text-xl" /> : <FiSun className="text-xl" />}
                    </button>

                    {/* CTA Button */}
                    <a
                        href="https://wa.me/201008009850"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition-transform hover:scale-105"
                    >
                        {t('header.join')}
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-dark-900 border-t dark:border-dark-800 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.path}
                                    href={link.path}
                                    className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex items-center justify-between pt-4 border-t dark:border-dark-800">
                                <button onClick={toggleLanguage} className="flex items-center space-x-2">
                                    <FiGlobe />
                                    <span>{i18n.language === 'en' ? 'Arabic' : 'English'}</span>
                                </button>
                                <button onClick={toggleTheme} className="flex items-center space-x-2">
                                    {theme === 'dark' ? <FiMoon /> : <FiSun />}
                                    <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
