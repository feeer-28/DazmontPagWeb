import { motion } from 'framer-motion'
import heroImage from '../assets/images/granos de cafe.jpg'

export default function BrandIntro() {
  return (
    <section
      id="brand-intro"
      className="py-24 md:py-32 lg:py-40 bg-stone-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={heroImage}  
              alt="Granos de café DAZMONT"
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-8 leading-tight">
              Más que café, un origen.
            </h2>
            
            <div className="space-y-6 text-stone-700 leading-relaxed">
              <p className="text-lg">
                {/* PROVISIONAL CONTENT - This will be replaced with the real brand story */}
                DAZMONT nace de la conexión profunda entre David Paz y las montañas de Cajibío, Cauca.
              </p>
              <p>
                El nombre de la marca tiene un significado especial: <strong className="text-stone-900">DAZ</strong> hace referencia a David Paz, creador y propietario, mientras que <strong className="text-stone-900">MONT</strong> evoca las montañas que dan origen a este café especial.
              </p>
              <p>
                {/* PROVISIONAL CONTENT - This will be replaced with the real brand story */}
                Desde las alturas de Cajibío, cultivamos una variedad Castillo que representa lo mejor del café colombiano. Cada grano cuenta la historia de un territorio, de una tradición cafetera y de un compromiso inquebrantable con la calidad.
              </p>
            </div>

            {/* Note about provisional content */}
            <p className="mt-8 text-sm text-stone-500 italic">
              * Contenido provisional - será reemplazado por la historia oficial de DAZMONT
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
