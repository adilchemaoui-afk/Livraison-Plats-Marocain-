import { Bike, Clock, Package, MapPin, Phone, CreditCard } from 'lucide-react'

const steps = [
  {
    icon: Package,
    title: 'Choisissez',
    description: 'Parcourez notre menu et selectionnez vos plats preferes.',
  },
  {
    icon: Phone,
    title: 'Commandez',
    description: 'Passez commande par telephone ou en ligne en quelques clics.',
  },
  {
    icon: Clock,
    title: 'Nous preparons',
    description: 'Nos chefs preparent votre commande avec soin et passion.',
  },
  {
    icon: Bike,
    title: 'Livraison',
    description: 'Recevez votre repas chaud et frais directement chez vous.',
  },
]

const features = [
  {
    icon: MapPin,
    title: 'Zone de livraison',
    description: 'Paris intra-muros et premiere couronne',
  },
  {
    icon: Clock,
    title: 'Horaires',
    description: 'Lun-Dim : 11h30 - 14h30 & 18h30 - 22h30',
  },
  {
    icon: Bike,
    title: 'Livraison gratuite',
    description: 'A partir de 25EUR d\'achat',
  },
  {
    icon: CreditCard,
    title: 'Paiement',
    description: 'Carte, espece ou tickets restaurant',
  },
]

export default function Delivery() {
  return (
    <section id="livraison" className="relative py-24 bg-[#14100d] pattern-zellige">
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-display text-gold text-lg tracking-[0.2em] uppercase mb-3">
            Comment ca marche
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[hsl(40,30%,95%)] mb-4">
            Livraison & <span className="text-gold italic">A Emporter</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-[hsl(40,10%,65%)] max-w-xl mx-auto">
            Profitez de nos delices marocains chez vous. Commandez facilement 
            et recevez votre repas dans les meilleures conditions.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gold-20" />
              )}
              
              <div className="w-16 h-16 rounded-full bg-gold-10 border border-gold-30 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-20 group-hover:border-gold-50 transition-all duration-300">
                <step.icon className="w-7 h-7 text-gold" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gold text-[#1a1510] font-heading font-bold flex items-center justify-center mx-auto mb-4 text-sm">
                {index + 1}
              </div>
              <h3 className="font-heading text-xl text-[hsl(40,30%,95%)] mb-2">
                {step.title}
              </h3>
              <p className="text-[hsl(40,10%,60%)] text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#1a1510] border border-gold-15 rounded-lg p-5 hover:border-gold-30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-gold-10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-heading text-[hsl(40,30%,95%)] mb-1">{feature.title}</h4>
              <p className="text-[hsl(40,10%,60%)] text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gold-10 via-gold-5 to-gold-10 border border-gold-20 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="font-heading text-2xl text-[hsl(40,30%,95%)] mb-3">
              Passez commande des maintenant
            </h3>
            <p className="text-[hsl(40,10%,60%)] mb-6">
              Appelez-nous ou commandez en ligne pour une experience marocaine chez vous.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+33123456789"
                className="btn-primary flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                01 23 45 67 89
              </a>
              <button className="btn-outline">Commander en ligne</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
