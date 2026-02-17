import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext'

const heroImages = [
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1974",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2053",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2070",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
]

const Hero = () => {
    const { t } = useLanguage()
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="relative h-screen w-full overflow-hidden bg-gray-900 dark:bg-dark">
            {/* Background Slideshow */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <img
                        src={heroImages[currentImageIndex]}
                        alt="Luxury Interior"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-white/10 dark:bg-black/60 mix-blend-multiply dark:mix-blend-normal" /> {/* Overlay: lighter for light mode */}
                </motion.div>
            </AnimatePresence>

            <div className="container relative flex h-full flex-col justify-center px-4 text-white z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="max-w-3xl"
                >
                    <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl drop-shadow-lg">
                        {t('hero_title')}
                    </h1>
                    <p className="mb-8 text-lg font-medium leading-relaxed text-gray-100 dark:text-gray-300 md:text-xl drop-shadow-md">
                        {t('hero_subtitle')}
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row">
                        <Link
                            to="/contact"
                            className="group inline-flex items-center justify-center rounded-none bg-[#dba61f] px-8 py-4 text-sm font-semibold text-black transition-all hover:bg-[#c9961a] shadow-lg"
                        >
                            {t('hero_cta')}
                            <ArrowRight className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:ml-2 rtl:mr-0 ltr:mr-2" />
                        </Link>
                        <Link
                            to="/portfolio"
                            className="group inline-flex items-center justify-center border border-white/50 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 shadow-lg"
                        >
                            {t('hero_secondary')}
                            <Play className="mr-2 h-4 w-4 fill-current rtl:ml-2 rtl:mr-0 ltr:mr-2" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
