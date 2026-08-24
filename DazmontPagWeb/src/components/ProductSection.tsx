import { brandData } from '../data/brand'
import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'
import logoDazmont from '../assets/images/logoDazmont.jpeg'

export default function ProductSection() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(brandData.whatsapp.defaultMessage)
    window.open(`${brandData.whatsapp.url}?text=${message}`, '_blank')
  }

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={logoDazmont}
              alt="Bolsa de café DAZMONT"
              className="w-full h-[400px] md:h-[500px] object-contain"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6">
              DAZMONT
            </h2>
            
            <p className="text-xl text-stone-700 mb-4">
              Café especial de origen
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-stone-900">
                  {coffeeData.commercialPresentation.weight}
                </span>
              </div>
              
              <div className="text-stone-600">
                <p className="mb-2">Disponible en:</p>
                <div className="flex gap-4">
                  {coffeeData.commercialPresentation.availableIn.map((option) => (
                    <span
                      key={option}
                      className="inline-block bg-stone-100 px-4 py-2 text-sm"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleWhatsAppClick}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-sm tracking-widest transition-colors duration-300"
            >
              COMPRAR POR WHATSAPP
            </button>

            <p className="mt-6 text-sm text-stone-500">
              Contacta directamente con nosotros para tu pedido
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
