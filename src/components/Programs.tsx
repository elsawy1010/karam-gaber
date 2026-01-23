import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FiActivity, FiTarget, FiZap, FiShield, FiAward, FiTrendingUp, FiHeart, FiStar, FiFeather } from 'react-icons/fi';

const Programs: React.FC = () => {
    const { t } = useTranslation();

    const programs = [
        {
            key: 'mma',
            icon: FiShield,
            gradient: "from-red-500 to-orange-600",
        },
        {
            key: 'kickboxing',
            icon: FiZap,
            gradient: "from-blue-500 to-cyan-500",
        },
        {
            key: 'wrestling',
            icon: FiTarget,
            gradient: "from-green-500 to-emerald-600",
        },
        {
            key: 'fitness',
            icon: FiActivity,
            gradient: "from-purple-500 to-pink-500",
        },
        {
            key: 'boxing',
            icon: FiAward,
            gradient: "from-yellow-500 to-orange-500",
        },
        {
            key: 'judo',
            icon: FiTrendingUp,
            gradient: "from-indigo-500 to-purple-600",
        },
        {
            key: 'karate',
            icon: FiStar,
            gradient: "from-rose-500 to-red-600",
        },
        {
            key: 'crossfit',
            icon: FiHeart,
            gradient: "from-teal-500 to-green-600",
        },
        {
            key: 'yoga',
            icon: FiFeather,
            gradient: "from-cyan-400 to-blue-500",
        }
    ];

    return (
        <section id="programs" className="py-20 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold font-sans mb-4"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            {t('programs.title')}
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                    >
                        {t('programs.description')}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((program, index) => (
                        <motion.div
                            key={program.key}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group border border-gray-100 dark:border-dark-700"
                        >
                            {/* Hover Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${program.gradient} text-white text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <program.icon />
                            </div>

                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {t(`programs.${program.key}`)}
                            </h3>

                            {/* Placeholder for future detailed description if needed */}
                            <div className="w-12 h-1 bg-gray-200 dark:bg-dark-600 rounded-full group-hover:bg-primary transition-colors duration-300"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
