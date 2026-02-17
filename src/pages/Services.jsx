import ServicesList from '../components/services/ServicesList'
import ServicesHero from '../components/services/ServicesHero'

const Services = () => {
    return (
        <div className="min-h-screen relative">
            <div className="fixed inset-0 z-[-1]">
                <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
                    alt="Background"
                    className="h-full w-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-[#050505]/90" />
            </div>
            <ServicesHero />
            <ServicesList />
        </div>
    )
}

export default Services
