import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingWhatsApp from '../ui/FloatingWhatsApp'

const Layout = () => {
    return (
        <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-black font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Header />
            <main className="flex-grow pt-24">
                <Outlet />
            </main>
            <Footer />
            <FloatingWhatsApp />
        </div>
    )
}

export default Layout
