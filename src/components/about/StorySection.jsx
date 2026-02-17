import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const StorySection = () => {
    const { t } = useLanguage()
    return (
        <section className="bg-transparent py-20 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container grid gap-12 px-4 md:grid-cols-2 md:items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative">
                        <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-[#dba61f] opacity-50" />
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
                            alt="Our Story"
                            className="relative z-10 w-full rounded-sm grayscale transition-all duration-500 hover:grayscale-0 shadow-xl"
                        />
                        <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b-2 border-r-2 border-[#dba61f] opacity-50" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="mb-6 text-3xl font-bold text-[#dba61f] md:text-4xl">{t('story_title')}</h2>
                    <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-300">
                        {t('story_p1')}
                    </p>
                    <p className="mb-8 leading-relaxed text-gray-600 dark:text-gray-300">
                        {t('story_p2')}
                    </p>
                    <div>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">{t('founder_name')}</p>
                        <p className="text-[#dba61f]">{t('founder_role')}</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default StorySection
