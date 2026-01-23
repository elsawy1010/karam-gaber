import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FiFacebook, FiPhone, FiMail } from 'react-icons/fi';
import logo from '../assets/logo.png';

const Footer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <footer id="footer" className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Section */}
                    <div>
                        <Link to="/" className="flex items-center gap-3 mb-4">
                            <img src={logo} alt="Karam Gaber Academy Logo" className="h-16 w-auto object-contain" />
                            <div className="text-2xl font-bold font-sans tracking-tighter">
                                <span className="text-primary">KARAM</span>
                                <span className="text-secondary ml-1">GABER</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 mb-6 max-w-sm">
                            {t('footer.description')}
                        </p>
                        <div className="flex space-x-4 rtl:space-x-reverse">
                            <a
                                href="https://www.facebook.com/karamgaberacademyson"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 text-white group hover:scale-110"
                                aria-label="Follow us on Facebook"
                            >
                                <FiFacebook className="text-2xl group-hover:animate-pulse" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 font-sans">{t('footer.links.title')}</h3>
                        <ul className="space-y-3">
                            {['home', 'about', 'locations', 'gallery'].map((link) => (
                                <li key={link}>
                                    <a href={`#${link === 'home' ? '' : link}`} className="text-gray-400 hover:text-primary transition-colors">
                                        {t(`footer.links.${link}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 font-sans">{t('footer.contact.title')}</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                                <FiPhone className="text-primary" />
                                <span dir="ltr">{t('footer.contact.phone')}</span>
                            </li>
                            <li className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                                <FiMail className="text-secondary" />
                                <span>{t('footer.contact.email')}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    {t('footer.copyright')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
