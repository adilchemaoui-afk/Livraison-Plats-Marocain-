import { useState } from 'react'
import { Plus, Leaf, Flame } from 'lucide-react'

type Category = 'entrees' | 'plats' | 'desserts' | 'boissons'

interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  image: string
  category: Category
  isVegetarian?: boolean
  isSpicy?: boolean
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Harira Traditionnelle',
    description: 'Soupe riche aux pois chiches, lentilles, vermicelles et coriandre fraiche.',
    price: '8.50',
    image: '/images/harira.jpg',
    category: 'entrees',
  },
  {
    id: 2,
    name: 'Briouates aux Crevettes',
    description: 'Triangles croustillants farcis aux crevettes epicees et vermicelles.',
    price: '10.00',
    image: '/images/briouates.jpg',
    category: 'entrees',
    isSpicy: true,
  },
  {
    id: 3,
    name: 'Corne de Gazelle',
    description: 'Patisseries fines en forme de croissant, farcies a la pate d\'amande a la fleur d\'oranger.',
    price: '7.50',
    image: '/images/corne-gazelle.jpg',
    category: 'desserts',
  },
  {
    id: 4,
    name: 'Tanjia Marrakchia',
    description: 'Boeuf mijote lentement dans une urne en terre cuite aux citrons confits et safran.',
    price: '21.00',
    image: '/images/tanjia.jpg',
    category: 'plats',
  },
  {
    id: 5,
    name: 'Tagine Poulet & Citrons',
    description: 'Poulet tendre aux olives vertes, citrons confits et epices douces.',
    price: '18.50',
    image: '/images/tagine-poulet.jpg',
    category: 'plats',
  },
  {
    id: 6,
    name: 'Couscous Royal',
    description: 'Agneau, poulet, merguez et sept legumes sur semoule parfumee.',
    price: '22.00',
    image: '/images/couscous-royal.jpg',
    category: 'plats',
  },
  {
    id: 7,
    name: 'Pastilla au Poulet',
    description: 'Feuilles croustillantes, poulet aux amandes, saupoudree de cannelle et sucre glace.',
    price: '19.50',
    image: '/images/pastilla.jpg',
    category: 'plats',
  },
  {
    id: 8,
    name: 'Mechoui d\'Agneau',
    description: 'Epaule d\'agneau rotie aux epices, servie avec legumes grilles.',
    price: '24.00',
    image: '/images/mechoui.jpg',
    category: 'plats',
  },
  {
    id: 9,
    name: 'The a la Menthe',
    description: 'The vert marocain a la menthe fraiche, servi dans des verres traditionnels.',
    price: '4.50',
    image: '/images/the-menthe.jpg',
    category: 'boissons',
  },
]

const categories: { key: Category; label: string }[] = [
  { key: 'entrees', label: 'Entrees' },
  { key: 'plats', label: 'Plats' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'boissons', label: 'Boissons' },
]

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>('plats')

  const filteredItems = menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="relative py-24 bg-[#14100d]">
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-display text-gold text-lg tracking-[0.2em] uppercase mb-3">
            La Carte
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[hsl(40,30%,95%)] mb-4">
            Notre <span className="text-gold italic">Menu</span>
          </h2>
          <div className="divider-gold mb-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-6 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-gold text-[#1a1510]'
                  : 'bg-transparent border border-gold-30 text-[hsl(40,30%,85%)] hover:border-gold hover:text-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="card-moroccan group">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1510]/70 to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2">
                  {item.isVegetarian && (
                    <div className="w-7 h-7 rounded-full bg-green-900/80 backdrop-blur-sm flex items-center justify-center">
                      <Leaf className="w-3.5 h-3.5 text-green-400" />
                    </div>
                  )}
                  {item.isSpicy && (
                    <div className="w-7 h-7 rounded-full bg-red-900/80 backdrop-blur-sm flex items-center justify-center">
                      <Flame className="w-3.5 h-3.5 text-red-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-heading text-lg text-[hsl(40,30%,95%)] group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <span className="price-tag whitespace-nowrap">{item.price} EUR</span>
                </div>
                <p className="text-[hsl(40,10%,60%)] text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="w-full py-2.5 border border-gold-30 rounded-sm text-gold text-sm font-medium flex items-center justify-center gap-2 hover:bg-gold hover:text-[#1a1510] transition-all duration-300">
                  <Plus className="w-4 h-4" />
                  Ajouter
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
