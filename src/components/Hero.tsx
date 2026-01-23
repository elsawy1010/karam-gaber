import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero-bg.png';

const Hero: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                {/* Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url(${heroBg})` }}
                ></div>

                {/* Overlay - lighter in light mode, darker in dark mode */}
                <div className="absolute inset-0 bg-white/80 dark:bg-black/80 transition-colors duration-500"></div>

                {/* Red/Green Accents */}
                <div className="absolute top-0 left-0 w-1/2 h-full bg-primary/10 dark:bg-primary/20 blur-[100px] rounded-full transform -translate-x-1/2 -translate-y-1/2 mix-blend-multiply dark:mix-blend-screen"></div>
                <div className="absolute bottom-0 right-0 w-1/2 h-full bg-secondary/10 dark:bg-secondary/20 blur-[100px] rounded-full transform translate-x-1/2 translate-y-1/2 mix-blend-multiply dark:mix-blend-screen"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-4 drop-shadow-sm font-sans tracking-tight">
                        {t('hero.title')}
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <p className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-8 font-light italic dir-ltr">
                        {t('hero.slogan')}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="https://wa.me/201008009850"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all shadow-lg hover:shadow-primary/50 transform hover:-translate-y-1 block sm:inline-block"
                    >
                        {t('hero.cta_join')}
                    </a>
                    <a
                        href="#programs"
                        className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-secondary/30 block sm:inline-block"
                    >
                        {t('hero.cta_programs')}
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
