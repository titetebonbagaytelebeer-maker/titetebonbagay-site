import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import HappyHour from '../components/HappyHour'
import Differentials from '../components/Differentials'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import BackToTop from '../components/BackToTop'

export default function Home(){
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="container">
          <Services />
          <HappyHour />
          <Differentials />
          <Gallery />
          <Testimonials />
          <ContactForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  )
}
