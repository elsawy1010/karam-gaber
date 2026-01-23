import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FiActivity, FiUsers, FiBox, FiTarget } from 'react-icons/fi';
import aboutImg from '../assets/about.png';

const features = [
    { key: 'training', icon: FiActivity },
    { key: 'coaches', icon: FiUsers },
    { key: 'equipment', icon: FiBox },
    { key: 'plans', icon: FiTarget },
];

const About: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="py-20 bg-gray-50 dark:bg-dark-800 transition-colors duration-300" id="about">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative rounded-2xl overflow-hidden shadow-2xl"
                        >
                            {/* About Image */}
                            <img
                                src={aboutImg}
                                alt="About Karam Gaber Academy"
                                className="w-full h-full object-cover aspect-video hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                        </motion.div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white font-sans">
                                {t('about.title')}
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                                {t('about.description')}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={feature.key}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                                        className="flex items-center space-x-4 rtl:space-x-reverse bg-white dark:bg-dark-900 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <div className="p-3 bg-primary/10 rounded-full text-primary">
                                            <feature.icon className="text-2xl" />
                                        </div>
                                        <span className="font-bold text-gray-800 dark:text-gray-200">
                                            {t(`about.features.${feature.key}`)}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
