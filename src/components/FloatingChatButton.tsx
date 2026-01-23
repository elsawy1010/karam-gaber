import React, { useState } from 'react';
import { FiMessageCircle, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingChatButton: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            {/* Chat Popup Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-0 right-0 md:bottom-24 md:right-6 z-50 w-full h-full md:w-96 md:h-[500px] bg-white dark:bg-dark-800 md:rounded-2xl shadow-2xl overflow-hidden border-0 md:border border-gray-200 dark:border-dark-700"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <FiMessageCircle className="text-white text-xl" />
                                <h3 className="text-white font-bold">الدعم الفني</h3>
                            </div>
                            <button
                                onClick={toggleChat}
                                className="text-white hover:bg-white/20 p-1 rounded-full transition-colors"
                                aria-label="Close chat"
                            >
                                <FiX className="text-xl" />
                            </button>
                        </div>

                        {/* Chat iframe */}
                        <iframe
                            src="https://n8n.momayazeg.shop/webhook/b61c4872-8cd7-4564-8366-a7fe9359efeb/chat"
                            className="w-full h-[calc(100%-56px)] md:h-[calc(100%-56px)] border-0"
                            title="Support Chat"
                            allow="microphone; camera"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Button */}
            <motion.button
                onClick={toggleChat}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`fixed bottom-6 right-6 z-50 w-14 h-14 ${isOpen ? 'bg-gray-600 md:block' : 'bg-gradient-to-br from-primary to-secondary'
                    } text-white rounded-full shadow-2xl hover:shadow-primary/50 flex items-center justify-center transition-all duration-300 group ${isOpen ? 'hidden md:flex' : 'flex'
                    }`}
                aria-label={isOpen ? "Close Support Chat" : "Open Support Chat"}
            >
                {isOpen ? (
                    <FiX className="text-2xl" />
                ) : (
                    <>
                        <FiMessageCircle className="text-2xl group-hover:animate-pulse" />
                        {/* Notification Dot */}
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></span>
                    </>
                )}
            </motion.button>
        </>
    );
};

export default FloatingChatButton;
