import Hero from '../components/home/Hero'
import ServicesSection from '../components/home/ServicesSection'
import GallerySection from '../components/home/GallerySection'
import StatsSection from '../components/home/StatsSection'

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black transition-colors duration-300">
            <Hero />
            <StatsSection />
            <ServicesSection />
            <GallerySection />
        </div>
    )
}

export default Home
