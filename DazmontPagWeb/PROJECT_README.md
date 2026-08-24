# DAZMONT - Landing Page

Sitio web profesional para DAZMONT, marca de café especial colombiano de origen único de Cajibío, Cauca.

## Stack Tecnológico

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React
- Framer Motion

## Estructura del Proyecto

```
src/
├── components/          # Componentes de UI reutilizables
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── BrandIntro.tsx
│   ├── OriginSection.tsx
│   ├── CoffeeProfile.tsx
│   ├── FlavorNotes.tsx
│   ├── ProductSection.tsx
│   ├── CoffeeJourney.tsx
│   ├── Gallery.tsx
│   ├── BrandStory.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── pages/              # Páginas de la aplicación
│   └── LandingPage.tsx
├── data/               # Datos centralizados
│   ├── brand.ts        # Información de la marca
│   └── coffee.ts       # Información del café
├── assets/
│   └── images/         # Imágenes del sitio
├── App.tsx             # Configuración de rutas
└── main.tsx            # Punto de entrada
```

## Instalación de Dependencias

El proyecto requiere las siguientes dependencias que deben ser instaladas:

```bash
npm install react-router-dom lucide-react framer-motion
npm install -D tailwindcss postcss autoprefixer @tailwindcss/vite
```

## Configuración de Tailwind CSS

Después de instalar Tailwind CSS, inicializar la configuración:

```bash
npx tailwindcss init -p
```

Actualizar `tailwind.config.js`:

```js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Agregar directivas de Tailwind a `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Imágenes Requeridas

Todas las imágenes deben colocarse en `src/assets/images/`:

- `hero-coffee.jpg` - Hero background
- `coffee-beans.jpg` - Brand intro
- `cajibio-mountains.jpg` - Origin section
- `chocolate.jpg` - Flavor note
- `panela.jpg` - Flavor note
- `citrus.jpg` - Flavor note
- `red-berries.jpg` - Flavor note
- `dazmont-bag.jpg` - Product image
- `coffee-plantation.jpg` - Gallery
- `coffee-served.jpg` - Gallery
- `coffee-cup.jpg` - Gallery (provisional)
- `coffee-detail.jpg` - Gallery

Ver `src/assets/images/README.md` para especificaciones detalladas.

## Datos Centralizados

### Información de la Marca (`src/data/brand.ts`)

- Nombre y eslogan
- Información de contacto (WhatsApp, Instagram)
- Historia de la marca (PROVISIONAL - debe ser reemplazada)
- Enlaces de navegación

### Información del Café (`src/data/coffee.ts`)

- Características técnicas (variedad, altitud, proceso, tueste)
- Notas de sabor con imágenes
- Presentación comercial
- Galería de imágenes

## Contenido Provisional

Los siguientes elementos están marcados como provisionales y deben ser reemplazados:

1. **Historia de la marca** en `BrandIntro.tsx` y `BrandStory.tsx`
2. **Instagram handle** en `brand.ts` (actualmente `@dazmont.coffee`)
3. **Información específica de la finca** en `OriginSection.tsx`
4. **Todas las imágenes** son placeholders

## Responsive Design

El sitio está diseñado con enfoque mobile-first y funciona en:

- Móvil: 320px - 430px
- Tablet: 768px - 1024px
- Desktop: 1280px+

Breakpoints utilizados:
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px

## Características Implementadas

- ✅ Navegación responsive con menú hamburguesa
- ✅ Hero con imagen de fondo y overlay
- ✅ Secciones con espaciado generoso
- ✅ Grid responsive para notas de sabor y galería
- ✅ Integración con WhatsApp (+57 315 339 4149)
- ✅ SEO básico (meta tags, Open Graph)
- ✅ Tipografía jerárquica
- ✅ Paleta de colores premium (negro, crema, dorado, marrón)
- ✅ Animaciones sutiles (hover, transiciones)
- ✅ Accesibilidad (alt tags, navegación por teclado)

## Ejecutar el Proyecto

```bash
npm run dev
```

## Build para Producción

```bash
npm run build
```

## Próximos Pasos

1. Instalar dependencias faltantes
2. Configurar Tailwind CSS
3. Agregar imágenes reales
4. Reemplazar contenido provisional con información oficial de David Paz
5. Actualizar Instagram handle con el usuario oficial
6. Probar en diferentes dispositivos
7. Optimizar imágenes para web
