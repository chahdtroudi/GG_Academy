import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { BookOpen, Brain, Calculator, Beaker, Clock, Users, CheckCircle } from "lucide-react";

export function CoursesPage() {
  const courses = [
    {
      icon: BookOpen,
      title: "Français",
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=800",
      description: "Maîtrise de la langue, littérature et techniques d'écriture",
      topics: [
        "Commentaire de texte",
        "Dissertation littéraire",
        "Analyse d'œuvres complètes",
        "Expression écrite et orale",
      ],
      duration: "2h par semaine",
      groupSize: "6-8 élèves",
    },
    {
      icon: Brain,
      title: "Philosophie",
      image: "https://images.unsplash.com/photo-1589892205905-a2cfe6eddf3d?w=800",
      description: "Développement de l'esprit critique et de l'argumentation",
      topics: [
        "Grands courants philosophiques",
        "Méthodologie de la dissertation",
        "Explication de texte",
        "Culture générale et réflexion",
      ],
      duration: "2h par semaine",
      groupSize: "6-8 élèves",
    },
    {
      icon: Calculator,
      title: "Mathématiques",
      image: "https://images.unsplash.com/photo-1602470708453-122a60d19f5d?w=800",
      description: "Algèbre, analyse et géométrie pour toutes filières",
      topics: [
        "Fonctions et dérivation",
        "Probabilités et statistiques",
        "Géométrie dans l'espace",
        "Résolution de problèmes",
      ],
      duration: "2h par semaine",
      groupSize: "6-8 élèves",
    },
    {
      icon: Beaker,
      title: "Sciences",
      image: "https://images.unsplash.com/photo-1580945793409-17afce9a340f?w=800",
      description: "Physique-Chimie et SVT selon votre spécialité",
      topics: [
        "Physique : mécanique et énergie",
        "Chimie : réactions et transformations",
        "SVT : génétique et évolution",
        "Expérimentations et raisonnement",
      ],
      duration: "2h par semaine",
      groupSize: "6-8 élèves",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1728743264705-776882fce48d?w=1920"
            alt="Classroom"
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
            Nos cours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90"
          >
            Une préparation complète dans toutes les matières
          </motion.p>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {courses.map((course, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <ScrollFade direction={index % 2 === 0 ? "left" : "right"}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3559C3]/80 to-transparent" />
                      <div className="absolute top-6 left-6">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                          <course.icon className="text-[#3559C3]" size={32} />
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollFade>

                <ScrollFade direction={index % 2 === 0 ? "right" : "left"}>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="text-4xl font-bold text-[#111827] mb-4">
                      {course.title}
                    </h2>
                    <p className="text-xl text-gray-600 mb-6">
                      {course.description}
                    </p>

                    <div className="bg-[#BCCAD6]/20 rounded-xl p-6 mb-6">
                      <h3 className="font-bold text-[#111827] mb-4 text-lg">
                        Programme :
                      </h3>
                      <div className="space-y-3">
                        {course.topics.map((topic, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <CheckCircle className="text-[#3559C3] flex-shrink-0 mt-0.5" size={20} />
                            <span className="text-gray-700">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 bg-white border-2 border-[#3559C3] rounded-lg px-4 py-2">
                        <Clock className="text-[#3559C3]" size={20} />
                        <span className="text-[#111827] font-semibold">
                          {course.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 bg-white border-2 border-[#3559C3] rounded-lg px-4 py-2">
                        <Users className="text-[#3559C3]" size={20} />
                        <span className="text-[#111827] font-semibold">
                          {course.groupSize}
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollFade>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-[#BCCAD6]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Tarifs et formules
            </h2>
            <p className="text-xl text-center text-gray-600 mb-16">
              Des offres adaptées à vos besoins
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Découverte",
                price: "45€",
                period: "par cours",
                features: [
                  "1 matière au choix",
                  "Sans engagement",
                  "Groupes de 6-8 élèves",
                  "Support pédagogique inclus",
                ],
              },
              {
                name: "Excellence",
                price: "160€",
                period: "par mois",
                features: [
                  "1 matière au choix",
                  "4 cours par mois",
                  "Suivi personnalisé",
                  "Accès ressources en ligne",
                  "Recommandé",
                ],
                highlighted: true,
              },
              {
                name: "Premium",
                price: "420€",
                period: "par mois",
                features: [
                  "3 matières au choix",
                  "12 cours par mois",
                  "Coaching individuel",
                  "Accès illimité ressources",
                  "Préparation examens blancs",
                ],
              },
            ].map((plan, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div
                  className={`rounded-2xl p-8 transition-all hover:scale-105 ${
                    plan.highlighted
                      ? "bg-gradient-to-br from-[#C41E3A] to-[#A01729] text-white shadow-2xl scale-105 border-4 border-white"
                      : "bg-white border-4 border-gray-200 hover:border-[#3559C3]"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="text-center mb-4">
                      <span className="bg-white text-[#C41E3A] px-4 py-1 rounded-full text-sm font-bold">
                        Le plus populaire
                      </span>
                    </div>
                  )}
                  <h3
                    className={`text-2xl font-bold mb-2 ${
                      plan.highlighted ? "text-white" : "text-[#111827]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span
                      className={
                        plan.highlighted ? "text-white/80" : "text-gray-600"
                      }
                    >
                      {" "}
                      / {plan.period}
                    </span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle
                          className={
                            plan.highlighted ? "text-white" : "text-[#3559C3]"
                          }
                          size={20}
                        />
                        <span
                          className={
                            plan.highlighted ? "text-white" : "text-gray-700"
                          }
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    className={`w-full py-4 rounded-lg font-bold transition-all ${
                      plan.highlighted
                        ? "bg-white text-[#C41E3A] hover:bg-[#BCCAD6] hover:shadow-xl"
                        : "bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white hover:shadow-[0_0_20px_rgba(196,30,58,0.6)] hover:scale-105"
                    }`}
                  >
                    Choisir cette formule
                  </button>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
