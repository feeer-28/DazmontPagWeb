import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BrandIntro from '../components/BrandIntro'
import OriginSection from '../components/OriginSection'
import CoffeeProfile from '../components/CoffeeProfile'
import FlavorNotes from '../components/FlavorNotes'
import ProductSection from '../components/ProductSection'
import CoffeeJourney from '../components/CoffeeJourney'
import Reviews from '../components/Gallery'
import BrandStory from '../components/BrandStory'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandIntro />
      <OriginSection />
      <CoffeeProfile />
      <FlavorNotes />
      <ProductSection />
      <CoffeeJourney />
      <Reviews />
      <BrandStory />
      <ContactSection />
      <Footer />
    </>
  )
}

export default Landing