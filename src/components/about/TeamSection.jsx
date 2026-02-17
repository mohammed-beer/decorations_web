import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const TeamSection = () => {
    const { t } = useLanguage()

    const team = [
        {
            name: t('team_member_1_name'),
            role: t('team_member_1_role'),
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: t('team_member_2_name'),
            role: t('team_member_2_role'),
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: t('team_member_3_name'),
            role: t('team_member_3_role'),
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: t('team_member_4_name'),
            role: t('team_member_4_role'),
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
        }
    ]

    return (
        <section className="bg-transparent py-20 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container px-4">
                <div className="mb-16 flex items-end justify-between">
                    <div>
                        <h2 className="mb-2 text-3xl font-bold">{t('experts_title')}</h2>
                        <div className="h-1 w-20 bg-[#dba61f]" />
                    </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-lg bg-black/40 backdrop-blur-md border border-white/10 shadow-lg"
                        >
                            <div className="aspect-[3/4] overflow-hidden grayscale transition-all duration-500 group-hover:grayscale-0">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                                <p className="text-sm text-[#dba61f]">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TeamSection
