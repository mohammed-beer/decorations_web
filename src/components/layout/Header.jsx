import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()
    const { language, setLanguage, t } = useLanguage()
    const { theme, toggleTheme } = useTheme()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    const navLinks = [
        { title: t('home'), path: '/' },
        { title: t('about'), path: '/about' },
        { title: t('services'), path: '/services' },
        { title: t('portfolio'), path: '/portfolio' },
        { title: t('contact'), path: '/contact' },
    ]

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 pt-4">
            {/* Logo - Independent of Nav */}
            <Link to="/" className="relative z-50 flex items-center gap-2 transition-transform hover:scale-105">
                <div className="flex rounded-lg bg-black/80 dark:bg-black/80 bg-white/80 p-2 backdrop-blur-sm shadow-lg border border-white/10 dark:border-white/10 border-black/5">
                    <span className="text-2xl font-bold tracking-tighter text-[#dba61f]">
                        {t('logo_text')}
                    </span>
                </div>
            </Link>

            {/* Navigation Pill - Centered */}
            <div className={`absolute left-1/2 -translate-x-1/2 transition-all duration-300 ${scrolled ? 'translate-y-0' : 'translate-y-0'}`}>
                <nav className="relative flex items-center gap-4 rounded-full bg-white/95 dark:bg-zinc-900/95 px-3 py-2 shadow-xl backdrop-blur-md border border-black/5 dark:border-white/10">

                    {/* Theme Toggle - Oval Shape in Center (Next to Lang) */}
                    <button
                        onClick={toggleTheme}
                        className="flex items-center justify-center gap-2 rounded-full bg-gray-100 dark:bg-black/50 px-4 py-2 text-sm font-medium transition-all hover:bg-gray-200 dark:hover:bg-white/10"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun className="h-4 w-4 text-[#dba61f]" /> : <Moon className="h-4 w-4 text-gray-600" />}
                        <span className="hidden sm:inline text-xs font-bold text-gray-700 dark:text-gray-300">
                            {theme === 'dark' ? 'Light' : 'Dark'}
                        </span>
                    </button>

                    {/* Language Switch */}
                    <div className="hidden md:flex items-center gap-1 rounded-full bg-gray-100 dark:bg-black p-1 shadow-inner">
                        <button
                            onClick={() => setLanguage('en')}
                            className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${language === 'en' ? 'bg-[#dba61f] text-black shadow-sm' : 'text-gray-600 dark:text-white hover:bg-black/5 dark:hover:bg-white/10'}`}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLanguage('ar')}
                            className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all shadow-sm ${language === 'ar' ? 'bg-[#dba61f] text-black shadow-sm' : 'text-gray-600 dark:text-white hover:bg-black/5 dark:hover:bg-white/10'}`}
                        >
                            AR
                        </button>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${location.pathname === link.path
                                    ? 'bg-[#dba61f]/10 text-[#dba61f]'
                                    : 'text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10'
                                    }`}
                            >
                                {link.title}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button - Visible on Mobile */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white transition-colors hover:bg-gray-200 dark:hover:bg-white/10 md:hidden"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </nav>
            </div>

            {/* Empty div to balance flex if needed */}
            <div className="w-0 md:w-auto"></div>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-4 right-4 z-40 rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-2xl md:hidden border border-black/5 dark:border-white/10"
                    >
                        <div className="flex flex-col space-y-4">
                            {/* Mobile Language Switch */}
                            <div className="flex items-center justify-center gap-2 rounded-full bg-gray-100 dark:bg-black p-1 shadow-lg mb-4">
                                <button
                                    onClick={() => { setLanguage('en'); setIsOpen(false); }}
                                    className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition-colors ${language === 'en' ? 'bg-[#dba61f] text-black' : 'text-gray-600 dark:text-white'}`}
                                >
                                    English
                                </button>
                                <button
                                    onClick={() => { setLanguage('ar'); setIsOpen(false); }}
                                    className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition-colors ${language === 'ar' ? 'bg-[#dba61f] text-black' : 'text-gray-600 dark:text-white'}`}
                                >
                                    العربية
                                </button>
                            </div>

                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center justify-between rounded-xl p-4 text-lg font-extrabold transition-all duration-300 ${location.pathname === link.path
                                        ? 'bg-[#dba61f]/10 text-[#dba61f]'
                                        : 'text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    {link.title}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header
