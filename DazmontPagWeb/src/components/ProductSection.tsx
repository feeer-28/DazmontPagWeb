import { brandData } from '../data/brand'
import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'
import bolsaCafe from '../assets/images/bolsacafe.jpeg'

export default function ProductSection() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(brandData.whatsapp.defaultMessage)
    window.open(`${brandData.whatsapp.url}?text=${message}`, '_blank')
  }

  return (
    <section className="py-20 md:py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Product image with shadow */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              <img
                src={bolsaCafe}
                alt="Bolsa de café DAZMONT"
                className="w-full h-[450px] md:h-[550px] object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Origin detail */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-center"
            >
              <p className="text-xs text-amber-700 uppercase tracking-widest mb-1">
                Café de Origen
              </p>
              <p className="text-sm text-stone-600 font-medium">
                Cajibío, Cauca · Colombia
              </p>
            </motion.div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            {/* Label */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs text-amber-700 uppercase tracking-widest mb-3"
            >
              Café de Especialidad
            </motion.p>

            {/* Brand name */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-4 tracking-tight"
            >
              DAZMONT
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-stone-600 mb-8 font-light"
            >
              Café especial de origen
            </motion.p>

            {/* Coffee characteristics */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-6 mb-8"
            >
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">Variedad</p>
                <p className="text-stone-900 font-medium">{coffeeData.variety}</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">Proceso</p>
                <p className="text-stone-900 font-medium">{coffeeData.process}</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">Tueste</p>
                <p className="text-stone-900 font-medium">{coffeeData.roast}</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">Altura</p>
                <p className="text-stone-900 font-medium">{coffeeData.altitude}</p>
              </div>
            </motion.div>

            {/* Golden line */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="w-16 h-px bg-amber-400 mb-8"
            />

            {/* Weight */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-6"
            >
              <p className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
                {coffeeData.commercialPresentation.weight}
              </p>
              <p className="text-sm text-stone-600 mb-4">Disponible en:</p>
              <div className="flex gap-3">
                {coffeeData.commercialPresentation.availableIn.map((option) => (
                  <span
                    key={option}
                    className="inline-block border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:border-amber-400 hover:text-amber-700 transition-colors duration-300"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* WhatsApp button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
              onClick={handleWhatsAppClick}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-sm tracking-widest transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              COMPRAR POR WHATSAPP
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-4 text-xs text-stone-500"
            >
              Contacta directamente con nosotros para tu pedido
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
