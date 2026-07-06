import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { ClipboardCheck, BookOpen, TrendingUp, Award, UserCheck, Target } from "lucide-react";

export function MethodPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1742549586702-c23994895082?w=1920"
            alt="Students"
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
            Notre méthode
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90"
          >
            Une approche structurée pour garantir votre réussite
          </motion.p>
        </div>
      </section>

      {/* Method Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <ScrollFade direction="left">
              <h2 className="text-4xl font-bold text-[#111827] mb-6">
                Une pédagogie éprouvée
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Notre méthode repose sur quatre piliers fondamentaux qui ont fait
                leurs preuves depuis 15 ans : évaluation personnalisée,
                apprentissage progressif, pratique intensive et suivi continu.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Chaque élève bénéficie d'un parcours sur mesure, adapté à son
                niveau initial et à ses objectifs. Nous combinons l'excellence
                académique avec une approche humaine et bienveillante.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Les résultats parlent d'eux-mêmes : 98% de réussite au Bac et une
                moyenne générale supérieure de 3 points à la moyenne nationale.
              </p>
            </ScrollFade>
            <ScrollFade direction="right">
              <img
                src="https://images.unsplash.com/photo-1598981457915-aea220950616?w=800"
                alt="Student"
                className="rounded-2xl shadow-2xl"
              />
            </ScrollFade>
          </div>

          {/* 4 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ClipboardCheck,
                title: "Évaluation",
                description: "Diagnostic précis du niveau et des besoins",
              },
              {
                icon: BookOpen,
                title: "Apprentissage",
                description: "Cours structurés avec progression adaptée",
              },
              {
                icon: TrendingUp,
                title: "Pratique",
                description: "Exercices ciblés et entraînements réguliers",
              },
              {
                icon: Award,
                title: "Validation",
                description: "Contrôles et examens blancs pour mesurer les progrès",
              },
            ].map((pillar, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-20 h-20 bg-[#3559C3] rounded-full flex items-center justify-center mx-auto mb-4">
                    <pillar.icon className="text-white" size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600">{pillar.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="py-20 bg-[#BCCAD6]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Les étapes de votre réussite
            </h2>
            <p className="text-xl text-center text-gray-600 mb-16">
              Un parcours en 6 étapes pour maximiser vos résultats
            </p>
          </ScrollFade>

          <div className="relative">
            {/* Animated Progress Line */}
            <motion.div
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#3559C3] via-[#3559C3] to-transparent hidden md:block"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />

            <div className="space-y-12">
              {[
                {
                  number: "01",
                  title: "Entretien initial",
                  description: "Rencontre avec l'élève et les parents pour définir les objectifs et comprendre les attentes.",
                  icon: UserCheck,
                },
                {
                  number: "02",
                  title: "Test de positionnement",
                  description: "Évaluation complète pour identifier le niveau actuel, les points forts et les axes d'amélioration.",
                  icon: ClipboardCheck,
                },
                {
                  number: "03",
                  title: "Programme personnalisé",
                  description: "Création d'un plan de travail sur mesure adapté au profil et aux besoins de l'élève.",
                  icon: Target,
                },
                {
                  number: "04",
                  title: "Cours hebdomadaires",
                  description: "Sessions de 2 heures en petits groupes avec exercices pratiques et révisions ciblées.",
                  icon: BookOpen,
                },
                {
                  number: "05",
                  title: "Suivi et ajustements",
                  description: "Évaluations régulières et adaptation du programme selon les progrès réalisés.",
                  icon: TrendingUp,
                },
                {
                  number: "06",
                  title: "Préparation finale",
                  description: "Examens blancs en conditions réelles et révisions intensives avant les épreuves officielles.",
                  icon: Award,
                },
              ].map((step, index) => (
                <ScrollFade key={index} delay={index * 0.1}>
                  <div
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      index % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="md:w-1/2">
                      <div
                        className={`bg-white rounded-2xl p-8 shadow-lg ${
                          index % 2 === 1 ? "md:text-right" : ""
                        }`}
                      >
                        <div
                          className={`flex items-center gap-4 mb-4 ${
                            index % 2 === 1 ? "md:justify-end" : ""
                          }`}
                        >
                          <div className="w-12 h-12 bg-[#3559C3]/10 rounded-full flex items-center justify-center">
                            <step.icon className="text-[#3559C3]" size={24} />
                          </div>
                          <span className="text-5xl font-bold text-[#3559C3]/20">
                            {step.number}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#111827] mb-3">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex md:w-1/2 justify-center">
                      <div className="w-20 h-20 bg-[#3559C3] text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-xl">
                        {step.number}
                      </div>
                    </div>
                  </div>
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Resources */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Nos outils pédagogiques
            </h2>
            <p className="text-xl text-center text-gray-600 mb-16">
              Des ressources complètes pour accompagner votre apprentissage
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Supports de cours",
                description: "Fiches de révision, exercices corrigés et annales commentées",
                image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=600",
              },
              {
                title: "Plateforme en ligne",
                description: "Accès 24/7 aux ressources numériques et vidéos explicatives",
                image: "https://images.unsplash.com/photo-1671774636942-3992e4dc5126?w=600",
              },
              {
                title: "Suivi personnalisé",
                description: "Carnet de bord digital et retours détaillés sur chaque évaluation",
                image: "https://images.unsplash.com/photo-1580945793409-17afce9a340f?w=600",
              },
            ].map((tool, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="group relative h-80 rounded-xl overflow-hidden">
                  <img
                    src={tool.image}
                    alt={tool.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3559C3]/90 via-[#3559C3]/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{tool.title}</h3>
                    <p className="text-white/90">{tool.description}</p>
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
