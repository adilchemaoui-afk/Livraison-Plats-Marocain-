import { Star, Plus } from 'lucide-react'

const featuredDishes = [
  {
    id: 1,
    name: 'Tagine Poulet & Citrons',
    description: 'Poulet tendre mijote aux olives vertes et citrons confits, parfume au safran et gingembre.',
    price: '18.50',
    image: '/images/tagine-poulet.jpg',
    rating: 4.9,
    badge: 'Best-Seller',
  },
  {
    id: 2,
    name: 'Couscous Royal',
    description: 'Agneau, poulet, merguez et sept legumes sur semoule fine, bouillon parfume aux epices.',
    price: '22.00',
    image: '/images/couscous-royal.jpg',
    rating: 4.8,
    badge: 'Signature',
  },
  {
    id: 3,
    name: 'Pastilla au Poulet',
    description: 'Feuilles de warqa croustillantes, poulet effiloche aux amandes et oeufs, saupoudree de cannelle.',
    price: '19.50',
    image: '/images/pastilla.jpg',
    rating: 4.9,
    badge: 'Tradition',
  },
  {
    id: 4,
    name: 'Mechoui d\'Agneau',
    description: 'Epaule d\'agneau rotie lentement, caramelisee aux epices, servie avec legumes grilles.',
    price: '24.00',
    image: '/images/mechoui.jpg',
    rating: 4.7,
    badge: null,
  },
]

export default function FeaturedDishes() {
  return (
    <section id="plats" className="relative py-24 bg-[#1a1510] pattern-zellige">
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-display text-gold text-lg tracking-[0.2em] uppercase mb-3">
            Nos Specialites
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[hsl(40,30%,95%)] mb-4">
            Plats <span className="text-gold italic">Principaux</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-[hsl(40,10%,65%)] max-w-xl mx-auto">
            Decouvrez nos creations les plus appreciees, preparees selon les traditions 
            marocaines avec des ingredients frais et de qualite.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="card-moroccan group">
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative sm:w-2/5 h-64 sm:h-auto overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1510]/60 to-transparent" />
                  {dish.badge && (
                    <div className="absolute top-4 left-4 bg-gold text-[#1a1510] text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                      {dish.badge}
                    </div>
                  )}
                  {/* Rating */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-[#1a1510]/80 backdrop-blur-sm px-2 py-1 rounded">
                    <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                    <span className="text-xs text-[hsl(40,30%,95%)] font-medium">{dish.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-xl text-[hsl(40,30%,95%)] mb-2 group-hover:text-gold transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-[hsl(40,10%,60%)] text-sm leading-relaxed mb-4">
                      {dish.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="price-tag text-2xl">{dish.price} EUR</div>
                    <button className="w-10 h-10 rounded-full bg-gold-10 border border-gold-30 flex items-center justify-center text-gold hover:bg-gold hover:text-[#1a1510] transition-all duration-300">
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
