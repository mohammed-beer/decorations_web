import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const FloatingWhatsApp = () => {
    const { t } = useLanguage()

    return (
        <motion.a
            href="https://wa.me/967781582995"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 0.3 }}
            className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-green-500/50"
            aria-label={t('whatsapp_chat')}
        >
            <MessageCircle className="h-8 w-8" />
            <span className="absolute right-full mr-4 hidden whitespace-nowrap rounded-lg bg-white px-3 py-1 text-sm font-bold text-black shadow-md md:block group-hover:block rtl:left-full rtl:right-auto rtl:ml-4 rtl:mr-0 ltr:right-full ltr:left-auto ltr:ml-0 ltr:mr-4">
                {t('connect_with_us')}
            </span>
        </motion.a>
    )
}

export default FloatingWhatsApp
