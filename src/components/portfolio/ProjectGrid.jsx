import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Eye } from 'lucide-react'
import Lightbox from '../ui/Lightbox'

const ProjectGrid = () => {
    const { t } = useLanguage()
    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedImage, setSelectedImage] = useState(null)

    const projects = [
        {
            id: 1,
            title: t('proj_1_title'),
            location: t('proj_1_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 2,
            title: t('proj_2_title'),
            location: t('proj_2_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 3,
            title: t('proj_3_title'),
            location: t('proj_3_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1556955112-28cde3817b0a?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 4,
            title: t('proj_4_title'),
            location: t('proj_4_loc'),
            category: "commercial",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 5,
            title: t('proj_5_title'),
            location: t('proj_5_loc'),
            category: "majlis",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 6,
            title: t('proj_6_title'),
            location: t('proj_6_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 7,
            title: t('proj_7_title'),
            location: t('proj_7_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 8,
            title: t('proj_8_title'),
            location: t('proj_8_loc'),
            category: "landscape",
            image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 9,
            title: t('proj_9_title'),
            location: t('proj_9_loc'),
            category: "commercial",
            image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 10,
            title: t('proj_10_title'),
            location: t('proj_10_loc'),
            category: "commercial",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 11,
            title: t('proj_11_title'),
            location: t('proj_11_loc'),
            category: "majlis",
            image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 12,
            title: t('proj_12_title'),
            location: t('proj_12_loc'),
            category: "landscape",
            image: "https://images.unsplash.com/photo-1558293842-c0fd3db86157?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 13,
            title: t('proj_13_title'),
            location: t('proj_13_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 14,
            title: t('proj_14_title'),
            location: t('proj_14_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 15,
            title: t('proj_15_title'),
            location: t('proj_15_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 16,
            title: t('proj_16_title'),
            location: t('proj_16_loc'),
            category: "commercial",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 17,
            title: t('proj_17_title'),
            location: t('proj_17_loc'),
            category: "residential",
            image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=2000"
        },
        {
            id: 18,
            title: t('proj_18_title'),
            location: t('proj_18_loc'),
            category: "landscape",
            image: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?auto=format&fit=crop&q=80&w=2000"
        }
    ]

    const categories = [
        { id: 'all', name: t('filter_all') },
        { id: 'residential', name: t('filter_res') },
        { id: 'commercial', name: t('filter_comm') },
        { id: 'majlis', name: t('filter_majlis') },
        { id: 'landscape', name: t('filter_landscape') },
    ]

    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory)

    return (
        <section className="pb-24 px-4 container">
            <div className="mb-12 flex flex-wrap justify-center gap-4">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`rounded-full px-6 py-2 text-sm font-medium transition-colors ${activeCategory === cat.id
                            ? 'bg-[#dba61f] text-black shadow-md'
                            : 'bg-black/40 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                            }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 1 }}
                        className="group relative cursor-pointer overflow-hidden rounded-lg bg-gray-900"
                    >
                        <div className="aspect-[4/3] overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 pointer-events-none">
                            <button
                                onClick={() => setSelectedImage(project)}
                                className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/20 px-6 py-2 backdrop-blur-md text-white hover:bg-white/40 transition-colors transform hover:scale-105"
                            >
                                <Eye className="h-5 w-5" />
                                <span className="font-medium text-sm">View</span>
                            </button>
                        </div>

                        <div className="absolute bottom-0 translate-y-4 p-6 transition-transform duration-300 group-hover:translate-y-0 w-full text-right rtl:text-right ltr:text-left z-20 pointer-events-none">
                            <h3 className="mb-1 text-xl font-bold text-white">{project.title}</h3>
                            <p className="text-sm text-[#dba61f]">{project.location}</p>
                        </div>
                    </motion.div>
                ))}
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

export default ProjectGrid
