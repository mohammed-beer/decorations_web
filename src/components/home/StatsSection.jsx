import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

const Counter = ({ value, label, suffix = '' }) => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-50px" })
    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, {
        duration: 2500,
        bounce: 0
    })

    useEffect(() => {
        if (inView) {
            motionValue.set(value)
        }
    }, [inView, value, motionValue])

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current) {
                // Determine format based on whether it's the "years" (2 digits) or "projects" (4 digits)
                // For small updates (like 0 to 26), standard counting is fine. 
                // formattedValue will have local string formatting if needed, but en-US standardizes 4,370
                ref.current.textContent = Math.floor(latest).toLocaleString('en-US') + suffix
            }
        })
    }, [springValue, suffix])

    return (
        <div className="group relative flex flex-col items-center justify-center p-8 transition-colors">
            {/* Background decoration */}
            <div className="absolute inset-0 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-white/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 shadow-xl" />

            <div className="relative z-10 flex flex-col items-center">
                <span
                    ref={ref}
                    className="mb-2 text-4xl font-bold md:text-5xl text-[#dba61f]"
                >
                    0
                </span>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white md:text-base">
                    {label}
                </p>
            </div>
        </div>
    )
}

const StatsSection = () => {
    const { t } = useLanguage()

    const stats = [
        { value: 26, label: t('stats_exp'), suffix: '+' },
        { value: 4370, label: t('stats_projects'), suffix: '' },
        { value: 60, label: t('stats_awards'), suffix: '+' },
        { value: 80, label: t('stats_experts'), suffix: '+' },
    ]

    return (
        <section className="bg-gray-50 dark:bg-black py-12 transition-colors duration-300 border-b border-gray-200 dark:border-white/5">
            <div className="container px-4">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
                    {stats.map((stat, index) => (
                        <Counter key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StatsSection
