import { ArrowRight, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { useState } from 'react'
import Lightbox from '../ui/Lightbox'

const GallerySection = () => {
    const { t, language } = useLanguage()
    const [selectedImage, setSelectedImage] = useState(null)
    const [currentIndex, setCurrentIndex] = useState(0)

    const projects = [
        {
            id: 1,
            title: t('project_title_1'),
            category: t('project_cat_1'),
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2053",
        },
        {
            id: 2,
            title: t('project_title_2'),
            category: t('project_cat_2'),
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2070",
        },
        {
            id: 3,
            title: t('project_title_3'),
            category: t('project_cat_3'),
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070",
        },
        // Adding more for carousel effect
        {
            id: 4,
            title: t('proj_4_title'),
            category: "Commercial",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 5,
            title: t('proj_5_title'),
            category: "Majlis",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
        }
    ]

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
    }

    // Determine visible projects (showing 3 at a time on desktop, 1 on mobile)
    // For simplicity in this carousel loop, we will just slide the index.
    // Actually, let's make it a simple single-large-image carousel or a row that slides.
    // Given the request for "buttons inside the image", it implies a single large view or focused view.
    // But the original design was a grid of 3.
    // Let's keep the grid of 3 but make it scrollable/slider.

    // However, the user said "add two circular buttons INSIDE THE IMAGE to pass images".
    // This usually means a slider.

    const visibleProjects = [
        projects[currentIndex],
        projects[(currentIndex + 1) % projects.length],
        projects[(currentIndex + 2) % projects.length],
    ]

    return (
        <section className="bg-transparent py-20 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container px-4">
                <div className="flex flex-col items-center justify-between gap-8 mb-12 md:flex-row">
                    <div>
                        <h2 className="text-3xl font-bold md:text-4xl mb-4">{t('featured_projects')}</h2>
                        <p className="max-w-xl text-gray-600 dark:text-gray-400">
                            {t('featured_projects_desc')}
                        </p>
                    </div>
                    <div className="flex gap-4">
                        {/* External Controls for Mobile if needed, but user asked for inside image */}
                        <Link
                            to="/portfolio"
                            className="group inline-flex items-center text-[#dba61f] hover:text-[#c9961a]"
                        >
                            {t('view_all_projects')} <ArrowRight className="mr-2 rtl:ml-2 rtl:mr-0 ltr:mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                {/* Carousel */}
                <div className="relative">
                    <div className="grid gap-6 md:grid-cols-3">
                        <AnimatePresence mode='popLayout'>
                            {visibleProjects.map((project, index) => (
                                <motion.div
                                    key={`${project.id}-${index}`}
                                    layout
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="group relative aspect-[4/5] overflow-hidden bg-gray-900 rounded-lg shadow-lg"
                                >
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

                                    {/* Eye Button */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 pointer-events-none">
                                        <button
                                            onClick={() => setSelectedImage(project)}
                                            className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/20 px-6 py-2 backdrop-blur-md text-white hover:bg-white/40 transition-colors transform hover:scale-105"
                                        >
                                            <Eye className="h-5 w-5" />
                                            <span className="font-medium text-sm">View</span>
                                        </button>
                                    </div>

                                    <div className="absolute bottom-0 p-8 w-full z-20 pointer-events-none">
                                        <p className="mb-2 text-sm text-[#dba61f]">{project.category}</p>
                                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                    </div>

                                    {/* Navigation Buttons (Inside Image) - Only showing on the middle one or all? 
                                    User said "inside the image". Let's put them on the sides of the row, 
                                    or if strictly inside, maybe on the first/last card?
                                    Actually, usually slider arrows are on the container.
                                    But "inside the image" might mean overlaid on the far left/right of the *row* of images.
                                    Let's put them absolute to the container, centered vertically.
                                */}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons Overlaying the images container (Circular) */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-[#dba61f] transition-colors rtl:right-2 rtl:left-auto"
                    >
                        <ChevronLeft className="h-6 w-6 rtl:rotate-180" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-[#dba61f] transition-colors rtl:left-2 rtl:right-auto"
                    >
                        <ChevronRight className="h-6 w-6 rtl:rotate-180" />
                    </button>
                </div>
            </div>

            <Lightbox
                isOpen={!!selectedImage}
                onClose={() => setSelectedImage(null)}
                imageSrc={selectedImage?.image}
                title={selectedImage?.title}
            />
        </section>
    )
}

export default GallerySection
