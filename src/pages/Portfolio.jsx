import ProjectGrid from '../components/portfolio/ProjectGrid'
import { useLanguage } from '../context/LanguageContext'

const Portfolio = () => {
    const { t } = useLanguage()

    return (
        <div className="min-h-screen relative isolate">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000"
                    alt="Background"
                    className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-[#050505]/80" />
            </div>
            <div className="relative z-10 pt-24 pb-12 text-center text-gray-900 dark:text-white">
                <h1 className="mb-4 text-4xl font-bold md:text-6xl">{t('portfolio_title')}</h1>
                <p className="mx-auto max-w-2xl text-gray-200 dark:text-gray-300">
                    {t('about_hero_subtitle')}
                </p>
            </div>
            <div className="relative z-10">
                <ProjectGrid />
            </div>
        </div>
    )
}

export default Portfolio
