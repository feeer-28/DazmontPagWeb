// Coffee data for DAZMONT
// Centralized coffee information that can be easily updated

export const coffeeData = {
  variety: 'Castillo',
  altitude: '1.760 m s. n. m.',
  process: 'Lavado',
  roast: 'Medio',
  presentation: 'Molido y en grano',
  
  // Commercial presentation
  commercialPresentation: {
    weight: '1 libra / 454 g',
    availableIn: ['Grano', 'Molido']
  },
  
  // Flavor notes with images
  flavorNotes: [
    {
      name: 'Chocolate',
      image: '/assets/images/chocolate.jpeg'
    },
    {
      name: 'Panela',
      image: '/assets/images/panela.jpg'
    },
    {
      name: 'Cítricos',
      image: '/assets/images/citricos.jpeg'
    },
    {
      name: 'Frutos rojos',
      image: '/assets/images/frutosrojos.jpeg'
    }
  ],
  
  // Coffee journey steps
  journey: [
    { step: 'ORIGEN', description: 'Cajibío, Cauca' },
    { step: 'SELECCIÓN', description: 'Granos premium' },
    { step: 'TUESTE', description: 'Tueste medio' },
    { step: 'PREPARACIÓN', description: 'Con cuidado' },
    { step: 'TAZA', description: 'Experiencia única' }
  ],
  
  // Gallery images
  gallery: [
    '/assets/images/coffee-beans.jpg',
    '/assets/images/cajibio-mountains.jpg',
    '/assets/images/coffee-plantation.jpg',
    '/assets/images/dazmont-bag.jpg',
    '/assets/images/coffee-served.jpg',
    '/assets/images/coffee-cup.jpg',
    '/assets/images/coffee-detail.jpg'
  ]
}

export type CoffeeData = typeof coffeeData
