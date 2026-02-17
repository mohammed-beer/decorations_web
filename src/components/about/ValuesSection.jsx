import { Eye, Target, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const ValuesSection = () => {
    const { t } = useLanguage()

    const values = [
        {
            icon: Eye,
            title: t('value_1_title'),
            description: t('value_1_desc')
        },
        {
            icon: Target,
            title: t('value_2_title'),
            description: t('value_2_desc')
        },
        {
            icon: Award,
            title: t('value_3_title'),
            description: t('value_3_desc')
        }
    ]

    return (
        <section className="bg-transparent py-20 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold decoration-[#dba61f] decoration-2 underline-offset-8">{t('values_title')}</h2>
                    <div className="mx-auto h-1 w-24 bg-[#dba61f]" />
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {values.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="rounded-lg bg-black/40 backdrop-blur-md border border-white/10 p-8 text-center transition-transform hover:-translate-y-2 hover:shadow-xl shadow-sm"
                        >
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#dba61f]/20 text-[#dba61f]">
                                <item.icon className="h-8 w-8" />
                            </div>
                            <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ValuesSection
