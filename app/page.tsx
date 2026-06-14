import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import WhyUs from '@/components/WhyUs'
import AboutDoctor from '@/components/AboutDoctor'
import Reviews from '@/components/Reviews'
import Location from '@/components/Location'
import BookingForm from '@/components/BookingForm'
import Footer from '@/components/Footer'
import MobileBar from '@/components/MobileBar'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <AboutDoctor />
        <Reviews />
        <Location />
        <BookingForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
