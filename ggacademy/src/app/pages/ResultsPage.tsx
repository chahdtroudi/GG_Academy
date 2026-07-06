import { ScrollFade } from "../components/ScrollFade";
import { Counter } from "../components/Counter";
import { motion } from "motion/react";
import { Trophy, TrendingUp, Users, Star } from "lucide-react";

export function ResultsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1920"
            alt="Résultats"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#3559C3]/85 via-[#3559C3]/75 to-[#C41E3A]/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4"
          >
            Nos Résultats
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Des résultats qui témoignent de notre engagement
          </motion.p>
        </div>
      </section>

      {/* Statistiques principales */}
      <section className="py-20 bg-gradient-to-b from-white to-[#BCCAD6]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-16">
              Des résultats qui parlent d'eux-mêmes
            </h2>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { icon: Trophy, value: 95, suffix: "%", label: "Taux de réussite global", color: "red" },
              { icon: Star, value: 16.2, suffix: "/20", label: "Moyenne générale", color: "blue" },
              { icon: Users, value: 500, suffix: "+", label: "Élèves accompagnés", color: "red" },
              { icon: TrendingUp, value: 87, suffix: "%", label: "Mentions Bien et TB", color: "blue" },
            ].map((stat, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow border-4 border-gray-100 hover:border-[#3559C3]">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    stat.color === "red" ? "bg-[#C41E3A]/10" : "bg-[#3559C3]/10"
                  }`}>
                    <stat.icon className={stat.color === "red" ? "text-[#C41E3A]" : "text-[#3559C3]"} size={32} />
                  </div>
                  <Counter
                    to={stat.value}
                    suffix={stat.suffix}
                    className={`text-5xl font-bold mb-3 ${
                      stat.color === "red"
                        ? "bg-gradient-to-r from-[#C41E3A] to-[#A01729] bg-clip-text text-transparent"
                        : "bg-gradient-to-r from-[#3559C3] to-[#2a47a0] bg-clip-text text-transparent"
                    }`}
                  />
                  <p className="text-gray-600 font-semibold">{stat.label}</p>
                </div>
              </ScrollFade>
            ))}
          </div>

          {/* Distribution des mentions */}
          <ScrollFade>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#111827] mb-8 text-center">
                Répartition des mentions — Session 2025
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { mention: "Très Bien", percentage: 42, color: "#C41E3A" },
                  { mention: "Bien", percentage: 45, color: "#3559C3" },
                  { mention: "Assez Bien", percentage: 11, color: "#5b7fd4" },
                  { mention: "Passable", percentage: 2, color: "#BCCAD6" },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="mb-4">
                      <motion.div
                        className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden relative"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                      >
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 rounded-t-lg"
                          style={{ backgroundColor: item.color }}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${item.percentage * 1.8}px` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </motion.div>
                    </div>
                    <p className="text-3xl font-bold text-[#111827] mb-1">{item.percentage}%</p>
                    <p className="text-gray-600 font-semibold text-sm">{item.mention}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollFade>
        </div>
      </section>

      {/* Résultats par programme */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Résultats par programme
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Nos élèves excellent dans tous les programmes
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { subject: "Baccalauréat Français", average: 17.2, national: 12.8 },
              { subject: "Baccalauréat Tunisien", average: 16.8, national: 12.3 },
              { subject: "Certifications linguistiques", average: 85, national: 65 },
              { subject: "Résultats globaux", average: 16.5, national: 12.0 },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#3559C3] transition-colors">
                  <h3 className="text-2xl font-bold text-[#111827] mb-6">{item.subject}</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">Moyenne G&G Academy</span>
                        <span className="font-bold text-[#3559C3]">
                          {item.average}{item.subject === "Certifications linguistiques" ? "%" : "/20"}
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-[#3559C3] rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(item.average / 20) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-500">Moyenne nationale</span>
                        <span className="font-bold text-gray-500">
                          {item.national}{item.subject === "Certifications linguistiques" ? "%" : "/20"}
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gray-400 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(item.national / 20) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-gray-100">
                    <p className="text-center text-[#C41E3A] font-bold text-lg">
                      +{(item.average - item.national).toFixed(1)}{item.subject === "Certifications linguistiques" ? " points %" : " points"}
                    </p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Parcours de réussite */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Parcours de réussite
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Leurs histoires inspirantes
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sophie Martin",
                year: "Promotion 2025",
                score: "18,5/20",
                mention: "Très Bien",
                quote: "De 12 à 18 en français grâce à G&G Academy. Une transformation incroyable !",
                destination: "Sciences Po Paris",
              },
              {
                name: "Ahmed Ben Ali",
                year: "Promotion 2025",
                score: "17,8/20",
                mention: "Très Bien",
                quote: "L'accompagnement personnalisé m'a permis de dépasser tous mes objectifs au Bac Tunisien.",
                destination: "Faculté de Médecine de Tunis",
              },
              {
                name: "Emma Rossi",
                year: "Promotion 2024",
                score: "Niveau C1",
                mention: "DELF C1 obtenu",
                quote: "J'ai obtenu la certification DELF C1 en seulement 18 mois. La méthode fonctionne vraiment !",
                destination: "Université Paris-Sorbonne",
              },
            ].map((story, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#3559C3] to-[#2a47a0] text-white rounded-full flex items-center justify-center text-2xl font-bold">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#111827]">{story.name}</h3>
                      <p className="text-sm text-gray-500">{story.year}</p>
                    </div>
                  </div>
                  <div className="bg-[#3559C3]/10 rounded-lg p-4 mb-4">
                    <p className="text-3xl font-bold text-[#3559C3] mb-1">{story.score}</p>
                    <p className="text-sm font-semibold text-gray-700">{story.mention}</p>
                  </div>
                  <p className="text-gray-700 italic mb-4">"{story.quote}"</p>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Admis à : <span className="font-semibold text-[#111827]">{story.destination}</span>
                    </p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
