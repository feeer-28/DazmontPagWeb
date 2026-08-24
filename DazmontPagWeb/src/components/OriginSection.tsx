import { brandData } from '../data/brand'
import { motion } from 'framer-motion'
import montCajibio from '../assets/images/montanasCajibio.jpeg'

export default function OriginSection() {
  return (
    <section
      id="origin"
      className="relative py-24 md:py-32 lg:py-40 bg-stone-900 text-white"
    >
      <div className="absolute inset-0">
        <img
          src={montCajibio}
          alt="Montañas de Cajibío, Cauca, Colombia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            De las montañas de Cajibío a tu taza.
          </h2>
          
          <div className="space-y-6 text-stone-200 leading-relaxed text-lg">
            <p>
              {brandData.origin} es el hogar de DAZMONT. Un territorio donde la altitud, el clima y la tradición cafetera se unen para crear un café de excepcional calidad.
            </p>
            <p>
              {/* PROVISIONAL CONTENT - General information about the territory */}
              A 1.760 metros sobre el nivel del mar, las montañas de Cajibío ofrecen las condiciones perfectas para el cultivo de café especial. La brisa de los Andes, la tierra volcánica y el cuidado artesanal de cada planta dan como resultado un grano con características únicas.
            </p>
            <p>
              {/* PROVISIONAL CONTENT - Will be replaced with specific information about the farm */}
              Cada taza de DAZMONT es un viaje a este paisaje, una conexión directa con el origen y con las manos que cultivan el café con pasión y dedicación.
            </p>
          </div>

          {/* Note about provisional content */}
          
          <p className="mt-8 text-sm text-stone-400 italic">
            * Información general del territorio - datos específicos de la finca serán agregados posteriormente
          </p>
          
        </motion.div>
      </div>
    </section>
  )
}
