import { useState } from 'react'
import { motion } from 'framer-motion'
import person1 from '../assets/images/person1.png'
import person2 from '../assets/images/person2.jpeg'
import person3 from '../assets/images/person3.jpeg'
import person4 from '../assets/images/person4.png'

// Review data
const reviews = [
  {
    id: 1,
    text: "El café estuvo delicioso. Se siente una excelente calidad desde el primer sorbo.",
    author: "Cliente DAZMONT",
    image: person1
  },
  {
    id: 2,
    text: "Me gustó mucho su sabor y aroma. Es un café que realmente se disfruta.",
    author: "Cliente DAZMONT",
    image: person2
  },
  {
    id: 3,
    text: "Un café con mucho carácter y una presentación muy bonita. Definitivamente lo volvería a comprar.",
    author: "Cliente DAZMONT",
    image: person3
  },
  {
    id: 4,
    text: "Me encantó la experiencia. El sabor es muy agradable y se nota el cuidado detrás del producto.",
    author: "Cliente DAZMONT",
    image: person4
  }
]

// Review Flip Card Component
function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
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
        className="relative w-full aspect-square cursor-pointer max-w-[280px] md:max-w-[320px] mx-auto"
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
          className="absolute inset-0 bg-gray-50 border border-amber-500 p-3 flex flex-col items-center justify-center text-center"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-3">
            Reseña
          </div>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-stone-800 text-xs md:text-sm leading-relaxed italic">
              "{review.text}"
            </p>
          </div>
          <div className="mt-3">
            <div className="w-6 h-px bg-amber-600 opacity-80 mb-2 mx-auto" />
            <p className="text-[10px] text-stone-600 uppercase tracking-wider">
              — {review.author}
            </p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)'
          }}
        >
          <img
            src={review.image}
            alt={review.author}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%2378716c' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='white' font-size='40'%3E👤%3C/text%3E%3C/svg%3E"
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Reviews() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Reseñas
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Lo que dicen quienes han probado DAZMONT
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {reviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
