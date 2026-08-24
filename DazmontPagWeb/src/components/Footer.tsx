import { brandData } from '../data/brand'
import { MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleWhatsAppClick = () => {
    window.open(brandData.whatsapp.url, '_blank')
  }

  const handleInstagramClick = () => {
    window.open(brandData.instagram.url, '_blank')
  }

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold tracking-wider mb-4">DAZMONT</h3>
            <p className="text-stone-400 mb-2">{brandData.origin}</p>
            <p className="text-stone-400 text-sm">{brandData.slogan}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Contacto</h4>
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-3"
            >
              <MessageCircle size={18} />
              <span>{brandData.whatsapp.number}</span>
            </button>
            <button
              onClick={handleInstagramClick}
              className="flex items-center gap-2 text-stone-400 hover:text-white transition-colors"
            >
              <span>{brandData.instagram.handle}</span>
            </button>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Navegación</h4>
            <ul className="space-y-2">
              {brandData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-stone-800 pt-8 text-center">
          <p className="text-stone-500 text-sm">
            © {currentYear} DAZMONT. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
