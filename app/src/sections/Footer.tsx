import { MapPin, Phone, Clock, Instagram, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0d0a08] border-t border-gold-15">
      <div className="section-padding max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full border-2 border-[hsl(43,55%,52%)] flex items-center justify-center">
                <span className="text-gold font-heading font-bold text-lg">M</span>
              </div>
              <h3 className="font-heading text-xl text-[hsl(40,30%,95%)]">
                Marrakech <span className="text-gold">Saveurs</span>
              </h3>
            </div>
            <p className="text-[hsl(40,10%,60%)] text-sm leading-relaxed mb-6">
              L'authentique cuisine marocaine livree chez vous. Des saveurs 
              heritees de traditions seculaires, preparees avec passion.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center text-gold hover:bg-gold hover:text-[#1a1510] transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center text-gold hover:bg-gold hover:text-[#1a1510] transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center text-gold hover:bg-gold hover:text-[#1a1510] transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-[hsl(40,30%,95%)] text-lg mb-5">Liens rapides</h4>
            <ul className="space-y-3">
              {[
                { name: 'Nos Plats', href: '#plats' },
                { name: 'Le Menu', href: '#menu' },
                { name: 'Notre Histoire', href: '#histoire' },
                { name: 'Livraison', href: '#livraison' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[hsl(40,10%,60%)] hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-[hsl(40,30%,95%)] text-lg mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-[hsl(40,10%,60%)] text-sm">
                  12 Rue de la Kasbah
                  <br />
                  75011 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+33123456789"
                  className="text-[hsl(40,10%,60%)] hover:text-gold transition-colors text-sm"
                >
                  01 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:contact@marrakechsaveurs.fr"
                  className="text-[hsl(40,10%,60%)] hover:text-gold transition-colors text-sm"
                >
                  contact@marrakechsaveurs.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-[hsl(40,30%,95%)] text-lg mb-5">Horaires</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-[hsl(40,30%,95%)] font-medium">Lundi - Vendredi</p>
                  <p className="text-[hsl(40,10%,60%)]">11h30 - 14h30</p>
                  <p className="text-[hsl(40,10%,60%)]">18h30 - 22h30</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-[hsl(40,30%,95%)] font-medium">Samedi - Dimanche</p>
                  <p className="text-[hsl(40,10%,60%)]">12h00 - 15h00</p>
                  <p className="text-[hsl(40,10%,60%)]">18h30 - 23h00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gold-15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[hsl(40,10%,50%)] text-xs">
            &copy; 2024 Marrakech Saveurs. Tous droits reserves.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[hsl(40,10%,50%)] hover:text-gold text-xs transition-colors">
              Mentions legales
            </a>
            <a href="#" className="text-[hsl(40,10%,50%)] hover:text-gold text-xs transition-colors">
              CGV
            </a>
            <a href="#" className="text-[hsl(40,10%,50%)] hover:text-gold text-xs transition-colors">
              Confidentialite
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
