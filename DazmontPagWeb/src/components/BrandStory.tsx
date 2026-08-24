import { brandData } from '../data/brand'
import { motion } from 'framer-motion'
import manCoffee from '../assets/images/hombretomandocafe.jpeg'

export default function BrandStory() {
  return (
    <section
      id="brand-story"
      className="py-24 md:py-32 lg:py-40 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl order-2 md:order-1"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-8 leading-tight">
              {brandData.story.title}
            </h2>
            
            <div className="space-y-6 text-stone-700 leading-relaxed whitespace-pre-line">
              {brandData.story.content}
            </div>

            {/* Note about provisional content */}
            <p className="mt-8 text-sm text-stone-500 italic">
              * Historia de ejemplo - será reemplazada por la historia oficial proporcionada por David Paz
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative order-1 md:order-2"
          >
            <img
              src={manCoffee}
              alt="Taza de café DAZMONT con logo"
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
            <p className="mt-4 text-sm text-stone-500 italic text-center">
              * Imagen provisional del logo en taza - será reemplazada por fotografía real
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
