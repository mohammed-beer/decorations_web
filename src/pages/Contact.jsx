import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'
import { useLanguage } from '../context/LanguageContext'

const Contact = () => {
    const { t } = useLanguage()

    return (
        <div className="min-h-screen relative isolate pt-20 pb-20">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80&w=2000"
                    alt="Background"
                    className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-[#050505]/80" />
            </div>
            <div className="container relative z-10 px-4">
                <div className="mb-16 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white md:text-6xl">{t('contact_page_title')}</h1>
                    <p className="mx-auto max-w-2xl text-gray-200 dark:text-gray-300">
                        {t('contact_page_desc')}
                    </p>
                    <div className="mx-auto mt-6 h-1 w-24 bg-[#dba61f]" />
                </div>

                <div className="grid gap-12 lg:grid-cols-2">
                    <ContactForm />
                    <ContactInfo />
                </div>

                <div className="mt-20">
                    <h2 className="mb-8 text-2xl font-bold text-center text-gray-900 dark:text-white">{t('map_title')}</h2>
                    <div className="h-[400px] w-full overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 shadow-lg grayscale hover:grayscale-0 transition-all duration-500">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14502.585579997424!2d46.79720645!3d24.66952045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f0687707e7769%3A0x867332219154784e!2sAl%20Sulay%2C%20Riyadh!5e0!3m2!1sen!2sae!4v1695555555555!5m2!1sen!2sae"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Location Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
