import { ArrowRight, Ruler, Paintbrush, Trees } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const ServicesSection = () => {
    const { t } = useLanguage()

    const services = [
        {
            icon: Ruler,
            title: t('arch_design'),
            description: t('arch_desc'),
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Paintbrush,
            title: t('interior_design'),
            description: t('interior_desc'),
            image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
        },
        {
            icon: Trees,
            title: t('landscape'),
            description: t('landscape_desc'),
            image: "https://images.unsplash.com/photo-1557429287-b2e26467fc2b?auto=format&fit=crop&q=80&w=800"
        },
    ]

    return (
        <section className="bg-[#0a0a0a] py-24 text-white">
            <div className="container px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold md:text-5xl">{t('services_title')}</h2>
                    <div className="mx-auto h-1 w-24 bg-[#dba61f]" />
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group border border-white/10 bg-white/5 p-8 transition-colors hover:border-[#dba61f]/50 hover:bg-white/10"
                        >
                            <div className="relative h-48 w-full overflow-hidden rounded-lg mb-6">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                            </div>
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#dba61f]/10 text-[#dba61f] group-hover:bg-[#dba61f] group-hover:text-black transition-colors">
                                <service.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-4 text-2xl font-semibold">{service.title}</h3>
                            <p className="mb-6 text-gray-400">{service.description}</p>
                            <Link
                                to="/services"
                                className="inline-flex items-center text-[#dba61f] hover:text-[#c9961a]"
                            >
                                {t('read_more')} <ArrowRight className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0 ltr:mr-2" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServicesSection
