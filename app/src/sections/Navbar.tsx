import { useState, useEffect } from 'react'
import { Menu, X, ShoppingBag, Phone } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Nos Plats', href: '#plats' },
    { name: 'Menu', href: '#menu' },
    { name: 'Notre Histoire', href: '#histoire' },
    { name: 'Livraison', href: '#livraison' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#1a1510]/95 backdrop-blur-md shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="w-full section-padding">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-[hsl(43,55%,52%)] flex items-center justify-center">
              <span className="text-gold font-heading font-bold text-lg">M</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading text-xl text-[hsl(40,30%,95%)] tracking-wide">
                Marrakech <span className="text-gold">Saveurs</span>
              </h1>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+33123456789"
              className="flex items-center gap-2 text-sm text-[hsl(40,30%,95%)] hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>01 23 45 67 89</span>
            </a>
            <button className="flex items-center gap-2 btn-primary text-sm">
              <ShoppingBag className="w-4 h-4" />
              Commander
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[hsl(40,30%,95%)] hover:text-gold transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#1a1510]/98 backdrop-blur-md border-t border-gold-20">
          <div className="section-padding py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[hsl(40,30%,95%)] hover:text-gold transition-colors py-2 text-lg font-heading"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-gold-20 space-y-3">
              <a
                href="tel:+33123456789"
                className="flex items-center gap-2 text-[hsl(40,30%,95%)] hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>01 23 45 67 89</span>
              </a>
              <button className="w-full btn-primary flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Commander
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
