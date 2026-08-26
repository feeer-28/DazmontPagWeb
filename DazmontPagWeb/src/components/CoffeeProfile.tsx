import { useState } from 'react'
import { coffeeData } from '../data/coffee'
import { motion } from 'framer-motion'
import variedad from '../assets/images/castillo.jpeg'
import elevacion from '../assets/images/elevacion.jpeg'
import procesamiento from '../assets/images/lavado.jpeg'
import tueste from '../assets/images/tueste.jpeg'
import presentacion from '../assets/images/cafemolidotostado.jpeg'

// Flip Card Component
function FlipCard({ 
  label, 
  value, 
  backImage, 
  backLabel,
  index 
}: { 
  label: string
  value: string
  backImage: string
  backLabel: string
  index: number
}) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full h-48 md:h-56 cursor-pointer"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ 
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d'
        }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-gray-50 border border-amber-500 p-6 flex flex-col items-center justify-center"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <div className="text-xs md:text-sm text-stone-800 uppercase tracking-widest mb-3">
            {label}
          </div>
          <div className="text-xl md:text-2xl lg:text-3xl font-bold text-stone-900 text-center">
            {value}
          </div>
          <div className="mt-4 w-8 h-px bg-amber-600 opacity-80" />
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-stone-800 p-6 flex flex-col items-center justify-center"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)'
          }}
        >
          <img
            src={backImage}
            alt={backLabel}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative z-10 text-amber-100 text-sm md:text-base font-semibold tracking-widest uppercase">
            {backLabel}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function CoffeeProfile() {
  const profiles = [
    { 
      label: 'Variedad', 
      value: coffeeData.variety,
      backImage: variedad,
      backLabel: 'Castillo'
    },
    { 
      label: 'Altitud', 
      value: coffeeData.altitude,
      backImage: elevacion,
      backLabel: coffeeData.altitude
    },
    { 
      label: 'Proceso', 
      value: coffeeData.process,
      backImage: procesamiento,
      backLabel: 'Proceso lavado'
    },
    { 
      label: 'Tueste', 
      value: coffeeData.roast,
      backImage: tueste,
      backLabel: 'Tueste medio'
    },
    { 
      label: 'Presentación', 
      value: coffeeData.presentation,
      backImage: presentacion,
      backLabel: 'Molido y en grano'
    }
  ]

  return (
    <section
      id="coffee-profile"
      className="py-16 md:py-20 lg:py-24 bg-stone-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-amber-500 mb-3 tracking-tight">
            El perfil de nuestro café
          </h2>
          <p className="text-stone-600 text-base md:text-lg max-w-2xl mx-auto">
            Características que definen la identidad de DAZMONT
          </p>
        </motion.div>

        {/* Introductory phrase */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-stone-700 text-sm md:text-base max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed italic"
        >
          Un café de origen único, cultivado en las montañas de Cajibío y pensado para revelar una taza equilibrada, dulce y vibrante.
        </motion.p>

        {/* Flip cards grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10 md:mb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {profiles.map((profile, index) => (
              <FlipCard
                key={index}
                label={profile.label}
                value={profile.value}
                backImage={profile.backImage}
                backLabel={profile.backLabel}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Origin signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-8 md:mb-10 pt-6 border-t border-stone-200"
        >
          <div className="text-center">
            <p className="text-xs md:text-sm text-stone-900 font-semibold tracking-widest mb-2">
              CAJIBÍO · CAUCA · COLOMBIA
            </p>
            <p className="text-sm text-stone-700 mb-2">
              {coffeeData.altitude}
            </p>
            <p className="text-sm text-amber-600 tracking-widest uppercase">
              Single Origin Specialty Coffee
            </p>
          </div>
        </motion.div>

        {/* Transition to flavor notes */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-stone-700 text-sm md:text-base">
            Descubre las notas que definen cada taza.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="w-12 h-px bg-amber-500" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
