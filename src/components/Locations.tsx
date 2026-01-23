import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import branchSidiGaber from '../assets/branch-sidi-gaber.png';

const locations = [
    { key: 'mansheya' },
    { key: 'azarita' },
    { key: 'sidi_gaber', isMain: true },
];

const Locations: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="py-20 bg-white dark:bg-dark-900 transition-colors duration-300" id="locations">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-sans mb-4">
                        {t('locations.title')}
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {locations.map((loc, index) => (
                        <motion.div
                            key={loc.key}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group ${loc.isMain ? 'lg:col-span-1 lg:-mt-8 border-2 border-primary' : ''}`}
                        >
                            {/* Card Background */}
                            <div className="h-64 bg-gray-200 dark:bg-dark-800 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                                {/* Branch image */}
                                {loc.isMain ? (
                                    <img
                                        src={branchSidiGaber}
                                        alt={t('locations.sidi_gaber.name')}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold opacity-30">
                                        {t(`locations.${loc.key}`)} Img
                                    </div>
                                )}
                            </div>

                            <div className="absolute bottom-0 w-full p-6 z-20 text-white">
                                {loc.isMain && (
                                    <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-2">
                                        {t('locations.sidi_gaber.badge')}
                                    </span>
                                )}
                                <h3 className="text-2xl font-bold font-sans mb-2 flex items-center gap-2">
                                    <FiMapPin className="text-primary" />
                                    {loc.isMain ? t('locations.sidi_gaber.name') : t(`locations.${loc.key}`)}
                                </h3>
                                {loc.isMain && (
                                    <p className="text-gray-300 text-sm mt-2">
                                        {t('locations.sidi_gaber.description')}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Locations;
