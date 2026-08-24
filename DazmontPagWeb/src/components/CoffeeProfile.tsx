import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'

export default function CoffeeProfile() {
  const profiles = [
    { label: 'Variedad', value: coffeeData.variety },
    { label: 'Altitud', value: coffeeData.altitude },
    { label: 'Proceso', value: coffeeData.process },
    { label: 'Tueste', value: coffeeData.roast },
    { label: 'Presentación', value: coffeeData.presentation }
  ]

  return (
    <section
      id="coffee-profile"
      className="py-24 md:py-32 lg:py-40 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            El perfil de nuestro café
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Características que definen la identidad de DAZMONT
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-stone-900 mb-3">
                {profile.value}
              </div>
              <div className="text-sm md:text-base text-stone-500 uppercase tracking-wider">
                {profile.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
