import AboutHero from '../components/about/AboutHero'
import StorySection from '../components/about/StorySection'
import ValuesSection from '../components/about/ValuesSection'
import TeamSection from '../components/about/TeamSection'

const About = () => {
    return (
        <div className="min-h-screen relative">
            <div className="fixed inset-0 z-[-1]">
                <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
                    alt="Background"
                    className="h-full w-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-[#050505]/90" />
            </div>
            <AboutHero />
            <StorySection />
            <ValuesSection />
            <TeamSection />
        </div>
    )
}

export default About
