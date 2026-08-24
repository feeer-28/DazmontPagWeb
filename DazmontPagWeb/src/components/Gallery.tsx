import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'
import granosCafe from '../assets/images/granos de cafe.jpg'
import montanasCajibio from '../assets/images/montanasCajibio.jpeg'
import logoDazmont from '../assets/images/logoDazmont.jpeg'
import chocolate from '../assets/images/chocolate.jpeg'
import panela from '../assets/images/panela.jpg'
import citricos from '../assets/images/citricos.jpeg'

const galleryImages = {
  '/assets/images/coffee-beans.jpg': granosCafe,
  '/assets/images/cajibio-mountains.jpg': montanasCajibio,
  '/assets/images/coffee-plantation.jpg': montanasCajibio,
  '/assets/images/dazmont-bag.jpg': logoDazmont,
  '/assets/images/coffee-served.jpg': chocolate,
  '/assets/images/coffee-cup.jpg': panela,
  '/assets/images/coffee-detail.jpg': citricos
}

export default function Gallery() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Galería
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Imágenes que cuentan nuestra historia
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {coffeeData.gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden aspect-square"
            >
              <img
                src={galleryImages[image as keyof typeof galleryImages]}
                alt={`Galería DAZMONT ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500 italic">
          * Imágenes provisionales - serán reemplazadas por fotografías profesionales
        </p>
      </div>
    </section>
  )
}
