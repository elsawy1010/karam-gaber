import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = ['all', 'team', 'workout', 'inspiration'];

const Gallery: React.FC = () => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('all');

    // Placeholder data - to be replaced with real images
    const items = Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        category: tabs[1 + (i % 3)], // Rotate categories
        title: `Image ${i + 1}`
    }));

    const filteredItems = activeTab === 'all'
        ? items
        : items.filter(item => item.category === activeTab);

    return (
        <section className="py-20 bg-gray-50 dark:bg-dark-800 transition-colors duration-300" id="gallery">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-sans mb-4">
                        {t('gallery.title')}
                    </h2>

                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 mt-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === tab
                                        ? 'bg-primary text-white shadow-lg scale-105'
                                        : 'bg-white dark:bg-dark-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700'
                                    }`}
                            >
                                {t(`gallery.tabs.${tab}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="aspect-square bg-gray-300 dark:bg-dark-700 rounded-xl overflow-hidden relative group cursor-pointer"
                            >
                                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold text-xl opacity-50">
                                    {t(`gallery.tabs.${item.category}`)} Placeholder
                                </div>
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">{item.title}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Gallery;
