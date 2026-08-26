import { ArrowDown } from 'lucide-react'
import { brandData } from '../data/brand'
import { motion } from 'framer-motion'
import heroImage from '../assets/images/granos de cafe.jpg'
import logoImage from '../assets/images/logoDazmont2.png'

export default function Hero() {
  const scrollToNext = () => {
    const element = document.querySelector('#brand-intro')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Granos de café DAZMONT"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <motion.img
          src={logoImage}
          alt="DAZMONT Logo"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-20 md:w-25 lg:w-20 mx-auto mb-6"
        />

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-6xl lg:text-7xl font-normal text-white mb-4 tracking-wider uppercase"
        >
          DAZMONT
        </motion.h1>

        {/* Origin */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl lg:text-3xl font-light text-white/90 mb-4 tracking-wide uppercase"
        >
          Café de Cajibío, Cauca, Colombia
        </motion.p>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-amber-200 mb-12 tracking-widest uppercase"
        >
          {brandData.slogan}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          onClick={scrollToNext}
          className="group bg-white text-black px-8 py-4 text-sm tracking-widest hover:bg-amber-200 transition-colors duration-300"
        >
          DESCUBRIR NUESTRO CAFÉ
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={32} />
      </motion.button>
    </section>
  )
}
