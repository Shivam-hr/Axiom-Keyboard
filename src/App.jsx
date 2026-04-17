import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Specs from './components/Specs'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Specs />
        <Gallery />
        <Reviews />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
