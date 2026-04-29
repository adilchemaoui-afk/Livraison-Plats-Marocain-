import { Award, Heart, ChefHat } from 'lucide-react'

export default function Story() {
  return (
    <section id="histoire" className="relative py-24 bg-[#1a1510] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald/10 rounded-full blur-3xl" />

      <div className="relative section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="/images/the-menthe.jpg"
                alt="The a la menthe marocain traditionnel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1510]/40 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-[#1a1510] border border-gold-30 rounded-lg p-6 shadow-xl max-w-[200px]">
              <p className="font-heading text-3xl text-gold mb-1">15+</p>
              <p className="text-sm text-[hsl(40,10%,65%)]">Annees d'experience culinaire</p>
            </div>
            {/* Border decoration */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-20 rounded-lg -z-10" />
          </div>

          {/* Content side */}
          <div>
            <p className="font-display text-gold text-lg tracking-[0.2em] uppercase mb-3">
              Notre Histoire
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-[hsl(40,30%,95%)] mb-6">
              Une Passion <span className="text-gold italic">Transmise</span>
            </h2>
            <div className="divider-gold mb-8 !mx-0" />

            <div className="space-y-4 text-[hsl(40,10%,70%)] leading-relaxed mb-10">
              <p>
                Fondee par une famille originaire de Marrakech, notre restaurant est ne d'un amour 
                profond pour la cuisine marocaine authentique. Chaque recette est heritee de 
                generation en generation, preservee avec soin et transmise avec passion.
              </p>
              <p>
                Nous selectionnons rigoureusement nos epices importees directement du Maroc — safran 
                de Taliouine, ras el hanout compose de plus de 30 epices, et huile d'argan du 
                Souss. Cette authenticite se retrouve dans chaque plat que nous preparons.
              </p>
              <p>
                Aujourd'hui, nous avons decide de partager cette richesse gastronomique avec vous 
                chez vous. Notre service de livraison et a emporter vous permet de savourer une 
                experience marocaine d'exception, ou que vous soyez.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center mx-auto mb-3">
                  <ChefHat className="w-5 h-5 text-gold" />
                </div>
                <p className="text-sm text-[hsl(40,30%,95%)] font-medium">Chefs Experts</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-5 h-5 text-gold" />
                </div>
                <p className="text-sm text-[hsl(40,30%,95%)] font-medium">Fait Maison</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold-10 border border-gold-20 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-5 h-5 text-gold" />
                </div>
                <p className="text-sm text-[hsl(40,30%,95%)] font-medium">Qualite Premium</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
