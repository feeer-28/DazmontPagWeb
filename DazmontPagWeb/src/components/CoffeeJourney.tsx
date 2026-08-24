import { coffeeData } from '../data/coffee'
import { ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CoffeeJourney() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Del origen a la taza
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            El recorrido de DAZMONT
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
          {coffeeData.journey.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex-1 text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-amber-200 mb-2">
                {step.step}
              </div>
              <div className="text-stone-400 text-sm md:text-base">
                {step.description}
              </div>
              
              {index < coffeeData.journey.length - 1 && (
                <div className="hidden md:flex justify-center mt-6">
                  <ArrowDown className="text-stone-600" size={24} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile arrow indicators */}
        <div className="flex md:hidden justify-center mt-8 space-x-4">
          {coffeeData.journey.slice(0, -1).map((_, index) => (
            <ArrowDown key={index} className="text-stone-600" size={24} />
          ))}
        </div>
      </div>
    </section>
  )
}
