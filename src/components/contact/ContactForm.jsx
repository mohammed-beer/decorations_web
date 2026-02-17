import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const ContactForm = () => {
    const { t } = useLanguage()

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-white/10 bg-black/40 backdrop-blur-md p-8 shadow-lg"
        >
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">{t('send_message')}</h2>
            <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">{t('full_name')}</label>
                        <input
                            type="text"
                            id="name"
                            className="w-full rounded-md border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-500 focus:border-[#dba61f] focus:outline-none focus:ring-1 focus:ring-[#dba61f] transition-colors"
                            placeholder={t('full_name')}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">{t('email')}</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full rounded-md border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-500 focus:border-[#dba61f] focus:outline-none focus:ring-1 focus:ring-[#dba61f] transition-colors"
                            placeholder="mohammed.73.nabil@gmail.com"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">{t('phone')}</label>
                    <input
                        type="tel"
                        id="phone"
                        className="w-full rounded-md border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-500 focus:border-[#dba61f] focus:outline-none focus:ring-1 focus:ring-[#dba61f] transition-colors"
                        placeholder="+966 0557781008"
                    />
                </div>

                <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">{t('project_details')}</label>
                    <textarea
                        id="message"
                        rows="5"
                        className="w-full rounded-md border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-500 focus:border-[#dba61f] focus:outline-none focus:ring-1 focus:ring-[#dba61f] transition-colors"
                        placeholder={t('project_details')}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-none bg-[#dba61f] px-8 py-4 font-bold text-black transition-transform hover:-translate-y-1 hover:shadow-lg md:w-auto"
                >
                    {t('send_message')}
                    <Send className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0 ltr:mr-2" />
                </button>
            </form>
        </motion.div>
    )
}

export default ContactForm
