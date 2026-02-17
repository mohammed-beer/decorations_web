import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

const Footer = () => {
    const { t } = useLanguage()

    return (
        <footer className="bg-gray-100 dark:bg-[#050505] pt-20 pb-10 text-gray-900 dark:text-gray-100 border-t border-gray-200 dark:border-white/5 transition-colors duration-300">
            <div className="container grid gap-12 px-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Brand */}
                <div>
                    <Link to="/" className="mb-6 inline-block">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 100" fill="none" className="h-12 w-auto">
                            <path d="M30 20 L50 20 L50 80 L30 80 Z" fill="#dba61f" />
                            <path d="M55 20 L75 20 L75 60 L55 60 Z" fill="#dba61f" opacity="0.8" />
                            <path d="M80 20 L100 20 L100 40 L80 40 Z" fill="#dba61f" opacity="0.6" />
                            <text x="120" y="65" fontFamily="'Manrope', sans-serif" fontSize="48" fontWeight="bold" className="fill-gray-900 dark:fill-white">
                                {t('logo_text')}
                            </text>
                            <circle cx="260" cy="65" r="5" fill="#dba61f" />
                        </svg>
                    </Link>
                    <p className="mb-6 leading-relaxed">
                        {t('brand_desc')}
                    </p>
                    <div className="flex space-x-4 rtl:space-x-reverse">
                        <a href="#" className="text-gray-600 hover:text-[#dba61f] dark:text-gray-300 dark:hover:text-[#dba61f] transition-colors"><Instagram className="h-5 w-5" /></a>
                        <a href="#" className="text-gray-600 hover:text-[#dba61f] dark:text-gray-300 dark:hover:text-[#dba61f] transition-colors"><Twitter className="h-5 w-5" /></a>
                        <a href="#" className="text-gray-600 hover:text-[#dba61f] dark:text-gray-300 dark:hover:text-[#dba61f] transition-colors"><Linkedin className="h-5 w-5" /></a>
                        <a href="#" className="text-gray-600 hover:text-[#dba61f] dark:text-gray-300 dark:hover:text-[#dba61f] transition-colors"><Facebook className="h-5 w-5" /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">{t('quick_links')}</h3>
                    <ul className="space-y-4">
                        <li><Link to="/about" className="hover:text-[#dba61f] transition-colors">{t('about')}</Link></li>
                        <li><Link to="/services" className="hover:text-[#dba61f] transition-colors">{t('services')}</Link></li>
                        <li><Link to="/portfolio" className="hover:text-[#dba61f] transition-colors">{t('portfolio')}</Link></li>
                        <li><Link to="/contact" className="hover:text-[#dba61f] transition-colors">{t('contact')}</Link></li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">{t('services_list')}</h3>
                    <ul className="space-y-4">
                        <li><span className="hover:text-[#dba61f] transition-colors cursor-pointer">{t('interior_design')}</span></li>
                        <li><span className="hover:text-[#dba61f] transition-colors cursor-pointer">{t('arch_design')}</span></li>
                        <li><span className="hover:text-[#dba61f] transition-colors cursor-pointer">{t('landscape')}</span></li>
                        <li><span className="hover:text-[#dba61f] transition-colors cursor-pointer">{t('project_mgmt')}</span></li>
                    </ul>
                </div>

                {/* Contact info */}
                <div>
                    <h3 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">{t('contact_info')}</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <MapPin className="ml-3 h-5 w-5 text-[#dba61f] shrink-0 rtl:ml-0 rtl:mr-3 ltr:mr-3" />
                            <span>{t('address')}</span>
                        </li>
                        <li className="flex items-center">
                            <Phone className="ml-3 h-5 w-5 text-[#dba61f] shrink-0 rtl:ml-0 rtl:mr-3 ltr:mr-3" />
                            <span dir="ltr">+966 781 582 995</span>
                        </li>
                        <li className="flex items-center">
                            <Mail className="ml-3 h-5 w-5 text-[#dba61f] shrink-0 rtl:ml-0 rtl:mr-3 ltr:mr-3" />
                            <a href="https://albayutsariaa.sa" target="_blank" rel="noopener noreferrer" className="hover:text-[#dba61f] transition-colors">albayutsariaa.sa</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mt-16 border-t border-gray-200 dark:border-white/5 pt-8 text-center text-sm md:text-right rtl:md:text-left">
                <div className="flex flex-col items-center justify-between md:flex-row">
                    <p>{t('rights')}</p>
                    <div className="mt-4 flex space-x-6 md:mt-0 rtl:space-x-reverse">
                        <a href="#" className="hover:text-[#dba61f] dark:hover:text-white transition-colors">{t('privacy')}</a>
                        <a href="#" className="hover:text-[#dba61f] dark:hover:text-white transition-colors">{t('terms')}</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
