import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'
import chocolateImage from '../assets/images/chocolate.jpeg'
import panelaImage from '../assets/images/panela.jpg'
import citricosImage from '../assets/images/citricos.jpeg'
import frutosrojosImage from '../assets/images/frutosrojos.jpeg'

const flavorImages = {
  '/assets/images/chocolate.jpeg': chocolateImage,
  '/assets/images/panela.jpg': panelaImage,
  '/assets/images/citricos.jpeg': citricosImage,
  '/assets/images/frutosrojos.jpeg': frutosrojosImage
}

export default function FlavorNotes() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Notas de sabor
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Descubre las características sensoriales de DAZMONT
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {coffeeData.flavorNotes.map((note, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden aspect-square"
            >
              <img
                src={flavorImages[note.image as keyof typeof flavorImages]}
                alt={`Nota de sabor: ${note.name}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-2xl md:text-3xl font-bold tracking-wider">
                  {note.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
