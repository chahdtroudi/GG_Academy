import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { FlaskConical, BookOpen, TrendingUp, Code, Cog, Calculator, CheckCircle, Clock, Users } from "lucide-react";
import { Link } from "react-router";

export function TunisianBacPage() {
  const tracks = [
    {
      icon: Calculator,
      name: "Mathématiques",
      description: "La filière d'excellence par excellence. Programme axé sur l'analyse, l'algèbre, les probabilités et la géométrie, avec une rigueur scientifique de haut niveau.",
      color: "blue",
    },
    {
      icon: FlaskConical,
      name: "Sciences",
      description: "Préparation complète aux disciplines scientifiques : physique-chimie, sciences naturelles et mathématiques, enseignées en arabe et en français.",
      color: "red",
    },
    {
      icon: BookOpen,
      name: "Lettres",
      description: "Maîtrise de la littérature arabe et française, de la philosophie et de l'histoire-géographie, pour développer l'esprit critique et la culture générale.",
      color: "blue",
    },
    {
      icon: TrendingUp,
      name: "Économie & Gestion",
      description: "Approche rigoureuse de l'économie, de la comptabilité et des mathématiques appliquées, en lien direct avec les exigences de l'examen national.",
      color: "red",
    },
    {
      icon: Code,
      name: "Informatique",
      description: "Algorithmique, programmation et mathématiques au cœur du programme. Une filière tournée vers les métiers du numérique et de l'ingénierie.",
      color: "blue",
    },
    {
      icon: Cog,
      name: "Technique",
      description: "Génie technique, dessin technique et sciences appliquées : une formation pratique et théorique pour les élèves de la filière technologique.",
      color: "red",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1920"
            alt="Baccalauréat Tunisien"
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
            Baccalauréat Tunisien
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Préparation adaptée au système tunisien — toutes sections
          </motion.p>
        </div>
      </section>

      {/* Présentation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollFade direction="left">
              <h2 className="text-4xl font-bold text-[#111827] mb-6">
                Maîtriser le programme tunisien
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Notre programme de Baccalauréat Tunisien est spécifiquement conçu pour les élèves suivant le système éducatif national tunisien. Nous offrons un enseignement expert dans toutes les filières, garantissant une préparation complète à l'examen national.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Grâce à une connaissance approfondie du programme tunisien et du format des épreuves, nos enseignants guident les élèves vers des résultats optimaux tout en consolidant des bases solides et durables.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-[#BCCAD6]/20 rounded-lg px-4 py-2">
                  <Clock className="text-[#3559C3]" size={20} />
                  <span className="text-[#111827] font-semibold">À partir de 2h par semaine</span>
                </div>
                <div className="flex items-center gap-2 bg-[#BCCAD6]/20 rounded-lg px-4 py-2">
                  <Users className="text-[#C41E3A]" size={20} />
                  <span className="text-[#111827] font-semibold">Petits groupes</span>
                </div>
              </div>
            </ScrollFade>
            <ScrollFade direction="right">
              <img
                src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800"
                alt="Élèves en cours"
                className="rounded-2xl shadow-2xl"
              />
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* Filières */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Filières disponibles
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Préparation complète pour toutes les spécialités du Bac Tunisien
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tracks.map((track, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className={`bg-white rounded-2xl p-8 border-4 transition-all hover:shadow-2xl hover:-translate-y-2 ${
                  track.color === "red"
                    ? "border-[#C41E3A]/20 hover:border-[#C41E3A]"
                    : "border-[#3559C3]/20 hover:border-[#3559C3]"
                }`}>
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
                    track.color === "red"
                      ? "bg-[#C41E3A]/10"
                      : "bg-[#3559C3]/10"
                  }`}>
                    <track.icon className={track.color === "red" ? "text-[#C41E3A]" : "text-[#3559C3]"} size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111827] mb-4">{track.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{track.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-16">
              Les atouts de notre programme
            </h2>
          </ScrollFade>

          <div className="space-y-6">
            {[
              { title: "Enseignants spécialisés", description: "Professeurs ayant une connaissance approfondie du curriculum et des exigences du Bac Tunisien." },
              { title: "Préparation par filière", description: "Enseignement adapté selon la section : Mathématiques, Sciences, Lettres, Économie, Informatique ou Technique." },
              { title: "Cours en arabe et en français", description: "Les matières sont enseignées dans les deux langues, conformément aux exigences des épreuves." },
              { title: "Travail sur sujets d'examen", description: "Entraînement intensif sur les sujets des sessions précédentes pour une préparation optimale." },
              { title: "Évaluations régulières", description: "Bilans continus pour mesurer la progression et identifier les points à renforcer." },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="flex items-start gap-4 bg-white border-l-8 border-l-[#3559C3] rounded-xl p-6 shadow-lg">
                  <CheckCircle className="text-[#3559C3] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl font-bold text-[#111827] mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#3559C3] to-[#C41E3A] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 border-4 border-white/10 rounded-full" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Réussissez votre Bac Tunisien
            </h2>
            <p className="text-xl text-white/90 mb-10">
              Rejoignez notre programme de préparation d'excellence dès aujourd'hui
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-full text-xl font-bold hover:shadow-[0_0_40px_rgba(196,30,58,0.8)] transition-all hover:scale-105 border-4 border-white/40"
            >
              S'inscrire maintenant
            </Link>
          </ScrollFade>
        </div>
      </section>
    </div>
  );
}
