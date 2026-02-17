import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const ContactInfo = () => {
    const { t } = useLanguage()

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
        >
            <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">{t('contact_info_title')}</h2>
                <p className="mb-8 text-gray-300">
                    {t('contact_info_desc')}
                </p>
            </div>

            <div className="space-y-6">
                <div className="flex items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#dba61f]/10 text-[#dba61f]">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <div className="mr-4 rtl:mr-4 ltr:ml-4">
                        <h3 className="text-lg font-semibold text-white">{t('visit_us')}</h3>
                        <p className="text-gray-400">{t('address')}</p>
                    </div>
                </div>

                <div className="flex items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#dba61f]/10 text-[#dba61f]">
                        <Phone className="h-6 w-6" />
                    </div>
                    <div className="mr-4 rtl:mr-4 ltr:ml-4">
                        <h3 className="text-lg font-semibold text-white">{t('phone')}</h3>
                        <p className="text-gray-400" dir="ltr">+966 781 582 995</p>
                        <span className="flex items-center text-sm text-gray-500 mt-1">
                            <Clock className="ml-1 h-3 w-3 rtl:ml-1 rtl:mr-0 ltr:mr-1" /> {t('hours_desc')}
                        </span>
                    </div>
                </div>

                <div className="flex items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#dba61f]/10 text-[#dba61f]">
                        <Mail className="h-6 w-6" />
                    </div>
                    <div className="mr-4 rtl:mr-4 ltr:ml-4">
                        <h3 className="text-lg font-semibold text-white">{t('email')}</h3>
                        <a href="https://albayutsariaa.sa" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dba61f] transition-colors">albayutsariaa.sa</a>
                    </div>
                </div>
            </div>

            <div className="pt-8">
                <a
                    href="https://wa.me/966781582995"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-1 hover:shadow-lg md:w-auto"
                >
                    <MessageCircle className="ml-2 h-5 w-5 rtl:ml-2 rtl:mr-0 ltr:mr-2" />
                    تحدث معنا عبر واتساب
                </a>
            </div>
        </motion.div>
    )
}

export default ContactInfo
