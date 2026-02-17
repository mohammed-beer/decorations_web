import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const AboutHero = () => {
    const { t } = useLanguage()
    return (
        <section className="relative h-[60vh] w-full overflow-hidden bg-gray-900 dark:bg-dark">
            <div className="absolute inset-0 opacity-40">
                <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
                    alt="Luxury Design Office"
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="container relative flex h-full flex-col justify-center px-4 text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
                        {t('about_hero_title')} <span className="text-[#dba61f]">{t('about_hero_subtitle')?.split(' ')[0]}</span><br />
                        {t('about_hero_subtitle')}
                    </h1>
                </motion.div>
            </div>
        </section>
    )
}

export default AboutHero
