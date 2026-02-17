import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Ruler, Home, Building2, Trees, Sofa, ClipboardCheck, ArrowLeft, Facebook, Mail, Send, MessageCircle, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

const ServicesList = () => {
    const { t } = useLanguage()
    const [isModalOpen, setIsModalOpen] = useState(false)

    const services = [
        {
            icon: Home,
            title: t('palace_finish'),
            description: t('palace_desc'),
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Ruler,
            title: t('villa_design'),
            description: t('villa_desc'),
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Building2,
            title: t('comm_spaces'),
            description: t('comm_desc'),
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Trees,
            title: t('landscape'),
            description: t('landscape_desc'),
            image: "https://images.unsplash.com/photo-1557429287-b2e26467fc2b?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Sofa,
            title: t('furniture_consult'),
            description: t('furniture_desc'),
            image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: ClipboardCheck,
            title: t('project_mgmt'),
            description: t('project_mgmt_desc'),
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
        }
    ]

    const socialLinks = [
        { name: 'WhatsApp', icon: MessageCircle, color: 'hover:text-green-500', href: '#' },
        { name: 'Facebook', icon: Facebook, color: 'hover:text-blue-600', href: '#' },
        { name: 'Telegram', icon: Send, color: 'hover:text-blue-400', href: '#' },
        { name: 'Gmail', icon: Mail, color: 'hover:text-red-500', href: 'mailto:info@maktabh.com' },
    ]

    return (
        <section className="bg-transparent py-20 text-gray-900 dark:text-white relative transition-colors duration-300">
            <div className="container px-4">
                {/* Header removed as it's now in ServicesHero */}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group rounded-xl border border-white/10 bg-black/40 backdrop-blur-md p-8 transition-colors hover:border-[#dba61f]/50 hover:shadow-lg hover:bg-black/60"
                        >
                            <div className="relative h-56 w-full overflow-hidden rounded-lg mb-6">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#dba61f]/10 text-[#dba61f] group-hover:bg-[#dba61f] group-hover:text-black transition-colors">
                                <service.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-4 text-2xl font-bold">{service.title}</h3>
                            <p className="mb-6 text-gray-400 group-hover:text-gray-300">{service.description}</p>
                            <Link to="/contact" className="inline-flex items-center text-sm font-medium text-[#dba61f] hover:text-[#c9961a]">
                                {t('discover_more')} <ArrowLeft className="mr-2 h-4 w-4 rotate-180 rtl:rotate-0" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-32 rounded-2xl bg-[#dba61f] p-12 text-center text-black md:p-20">
                    <h2 className="mb-6 text-3xl font-bold md:text-5xl">{t('ready_to_start')}</h2>
                    <p className="mb-8 text-lg font-medium opacity-90">{t('start_journey')}</p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-block cursor-pointer rounded-none bg-black px-10 py-4 font-bold text-white transition-transform hover:-translate-y-1 hover:shadow-lg"
                    >
                        {t('start_project_btn')}
                    </button>
                </div>
            </div>

            {/* Contact Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#111] p-8 text-center shadow-2xl border border-white/10"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute right-4 top-4 text-gray-400 hover:text-white"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            <h3 className="mb-2 text-2xl font-bold text-white">{t('contact_modal_title')}</h3>
                            <p className="mb-8 text-gray-400">{t('contact_choose')}</p>

                            <div className="grid grid-cols-2 gap-4">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        className={`flex flex-col items-center gap-3 rounded-xl bg-white/5 p-6 transition-all hover:bg-white/10 ${social.color}`}
                                    >
                                        <social.icon className="h-8 w-8" />
                                        <span className="font-medium text-white">{social.name}</span>
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default ServicesList
