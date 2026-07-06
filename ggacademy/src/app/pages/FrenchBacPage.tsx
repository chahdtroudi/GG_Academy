import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { BookOpen, Brain, Calculator, FlaskConical, Globe2, Microscope, CheckCircle, Clock, Users } from "lucide-react";
import { Link } from "react-router";

export function FrenchBacPage() {
  const subjects = [
    { icon: Calculator, name: "Mathématiques", description: "Algèbre, analyse, géométrie, probabilités" },
    { icon: FlaskConical, name: "Physique-Chimie", description: "Mécanique, thermodynamique, ondes, chimie" },
    { icon: Microscope, name: "SVT", description: "Biologie cellulaire, génétique, écologie" },
    { icon: Globe2, name: "Histoire-Géographie", description: "Histoire de France, géopolitique mondiale" },
    { icon: Brain, name: "Philosophie", description: "Pensée critique, éthique, grands philosophes" },
    { icon: BookOpen, name: "Français", description: "Analyse littéraire, dissertation, commentaire composé" },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920"
            alt="Baccalauréat Français"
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
            Baccalauréat Français
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Préparation complète au programme français — toutes matières
          </motion.p>
        </div>
      </section>

      {/* Présentation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollFade direction="left">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800"
                alt="Élève en cours"
                className="rounded-2xl shadow-2xl"
              />
            </ScrollFade>
            <ScrollFade direction="right">
              <h2 className="text-4xl font-bold text-[#111827] mb-6">
                Excellence en éducation française
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Notre programme de Baccalauréat Français offre une préparation complète à toutes les matières du curriculum national. Grâce à des enseignants experts et une méthodologie éprouvée, nos élèves maîtrisent les contenus et développent la pensée critique indispensable à la réussite.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Que vous prépariez une série scientifique, littéraire ou économique, notre approche personnalisée s'adapte à vos forces et vous aide à atteindre votre plein potentiel.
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
          </div>
        </div>
      </section>

      {/* Matières */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Matières enseignées
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Toutes les matières du Bac Français avec des enseignants spécialisés
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 border-4 border-transparent hover:border-[#3559C3] transition-all hover:shadow-xl">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3559C3]/10 to-[#C41E3A]/10 rounded-full flex items-center justify-center mb-4">
                    <subject.icon className="text-[#3559C3]" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-2">{subject.name}</h3>
                  <p className="text-gray-600">{subject.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Organisation des cours */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-16">
              Organisation des cours
            </h2>
          </ScrollFade>

          <div className="space-y-6">
            {[
              { title: "Séances hebdomadaires", description: "À partir de 4 heures par matière, planifiées selon votre disponibilité." },
              { title: "Petits groupes", description: "Des groupes restreints pour une attention véritablement personnalisée." },
              { title: "Examens blancs", description: "Évaluations régulières et épreuves complètes en conditions réelles." },
              { title: "Soutien individuel", description: "Séances de tutorat en face-à-face disponibles sur demande." },
              { title: "Ressources pédagogiques", description: "Documents de synthèse, fiches de révision et sujets des années précédentes commentés." },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="flex items-start gap-4 bg-white border-l-8 border-l-[#C41E3A] rounded-xl p-6 shadow-lg">
                  <CheckCircle className="text-[#C41E3A] flex-shrink-0 mt-1" size={24} />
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
        <div className="absolute top-0 right-0 w-64 h-64 border-4 border-white/10 rounded-full" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Commencez votre préparation
            </h2>
            <p className="text-xl text-white/90 mb-10">
              Rejoignez nos élèves et visez l'excellence au Bac Français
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
