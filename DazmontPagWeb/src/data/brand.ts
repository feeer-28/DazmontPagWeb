// Brand data for DAZMONT
// Centralized brand information that can be easily updated

export const brandData = {
  name: 'DAZMONT',
  owner: 'David Paz',
  origin: 'Cajibío, Cauca, Colombia',
  slogan: 'Single Origin Specialty Coffee',
  description: 'Café especial colombiano de origen único, producido en Cajibío, Cauca, Colombia.',
  
  // Contact information
  whatsapp: {
    number: '+57 315 339 4149',
    url: 'https://wa.me/573153394149',
    defaultMessage: 'Hola, estoy interesado en conocer/comprar el café DAZMONT.'
  },
  
  instagram: {
    handle: '@dazmont.coffee', // PROVISIONAL - Replace with real Instagram handle
    url: 'https://instagram.com/dazmont.coffee' // PROVISIONAL - Update with real URL
  },
  
  // Brand story - PROVISIONAL CONTENT
  // This will be replaced with the real story provided by David Paz
  story: {
    title: 'La historia detrás de DAZMONT',
    content: `DAZMONT nace de la conexión profunda entre David Paz y las montañas de Cajibío, Cauca. 
    El nombre de la marca tiene un significado especial: DAZ hace referencia a David Paz, creador y propietario, 
    mientras que MONT evoca las montañas que dan origen a este café especial.
    
    Desde las alturas de Cajibío, a 1.760 metros sobre el nivel del mar, cultivamos una variedad Castillo 
    que representa lo mejor del café colombiano. Cada grano cuenta la historia de un territorio, de una tradición 
    cafetera y de un compromiso inquebrantable con la calidad.
    
    DAZMONT no es solo café, es el resultado de años de dedicación, aprendizaje y pasión por llevar 
    lo más auténtico de Colombia directamente a tu taza.`,
    // PROVISIONAL - This story will be replaced with the real brand story
    isProvisional: true
  },
  
  // Navigation links
  navLinks: [
    { label: 'Inicio', href: '#hero' },
    { label: 'Nuestro café', href: '#coffee-profile' },
    { label: 'Origen', href: '#origin' },
    { label: 'Historia', href: '#brand-story' },
    { label: 'Contacto', href: '#contact' }
  ]
}

export type BrandData = typeof brandData
