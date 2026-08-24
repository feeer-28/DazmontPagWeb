import { brandData } from '../data/brand'
import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(brandData.whatsapp.defaultMessage)
    window.open(`${brandData.whatsapp.url}?text=${message}`, '_blank')
  }

  const handleInstagramClick = () => {
    window.open(brandData.instagram.url, '_blank')
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-32 lg:py-40 bg-stone-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Haz de DAZMONT parte de tu próxima taza.
          </h2>
          
          <p className="text-stone-300 text-lg mb-12">
            Contáctanos directamente para conocer más sobre nuestro café o realizar tu pedido.
          </p>

          <div className="space-y-6">
            {/* WhatsApp Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={handleWhatsAppClick}
              className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-sm tracking-widest transition-colors duration-300"
            >
              <MessageCircle size={24} />
              COMPRAR POR WHATSAPP
            </motion.button>

            <div className="text-stone-400">
              <p className="mb-2">{brandData.whatsapp.number}</p>
            </div>

            {/* Instagram */}
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              onClick={handleInstagramClick}
              className="inline-flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
            >
              <span className="text-lg">{brandData.instagram.handle}</span>
            </motion.button>

            {/* Note about provisional Instagram */}
            <p className="text-sm text-stone-500 italic mt-4">
              * Instagram provisional - será actualizado con el usuario oficial
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
