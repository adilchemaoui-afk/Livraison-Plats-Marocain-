import { ChevronDown, Clock, MapPin, Truck } from 'lucide-react'

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-moroccan.jpg"
          alt="Table marocaine luxueuse avec tagine et lanternes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1510]/70 via-[#1a1510]/50 to-[#1a1510]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center section-padding max-w-5xl mx-auto pt-24">
        <div className="animate-fade-in">
          {/* Ornament top */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[hsl(43,55%,52%)]" />
            <div className="w-2 h-2 rotate-45 border border-[hsl(43,55%,52%)]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[hsl(43,55%,52%)]" />
          </div>

          <p className="font-display text-gold text-xl md:text-2xl tracking-[0.3em] uppercase mb-4">
            Cuisine Marocaine Authentique
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[hsl(40,30%,95%)] leading-tight mb-6">
            Marrakech
            <br />
            <span className="text-gold italic">Saveurs</span>
          </h1>

          <p className="font-body text-[hsl(40,30%,85%)] text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
            Decouvrez l'essence de la gastronomie marocaine. Des tagines parfumes aux couscous royaux, 
            une experience culinaire d'exception livree chez vous.
          </p>

          {/* Ornament bottom */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[hsl(43,55%,52%)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[hsl(43,55%,52%)]" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[hsl(43,55%,52%)]" />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#menu" className="btn-primary text-lg px-10 py-4">
              Voir le Menu
            </a>
            <a href="#plats" className="btn-outline text-lg px-10 py-4">
              Nos Specialites
            </a>
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-[hsl(40,30%,85%)]">
              <div className="w-10 h-10 rounded-full border border-gold-30 flex items-center justify-center">
                <Truck className="w-5 h-5 text-gold" />
              </div>
              <div className="text-left">
                <p className="text-xs text-[hsl(40,10%,65%)]">Livraison</p>
                <p className="text-sm font-medium">Gratuite des 25EUR</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[hsl(40,30%,85%)]">
              <div className="w-10 h-10 rounded-full border border-gold-30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-gold" />
              </div>
              <div className="text-left">
                <p className="text-xs text-[hsl(40,10%,65%)]">Preparation</p>
                <p className="text-sm font-medium">30-45 min</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[hsl(40,30%,85%)]">
              <div className="w-10 h-10 rounded-full border border-gold-30 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <div className="text-left">
                <p className="text-xs text-[hsl(40,10%,65%)]">A emporter</p>
                <p className="text-sm font-medium">Sur commande</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#plats" className="text-gold-light hover:text-gold transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  )
}
