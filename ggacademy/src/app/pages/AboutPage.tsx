import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { Award, Heart, Target, Users } from "lucide-react";
import { Link } from "react-router";

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920"
            alt="Bibliothèque"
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
            À propos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Une institution dédiée à votre réussite
          </motion.p>
        </div>
      </section>

      {/* Notre mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollFade direction="left">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"
                alt="Élève en cours"
                className="rounded-2xl shadow-2xl"
              />
            </ScrollFade>
            <ScrollFade direction="right">
              <h2 className="text-4xl font-bold text-[#111827] mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                G&G Academy a été créée avec une vision claire : offrir une préparation d'élite aux examens du Baccalauréat Français et Tunisien, ainsi qu'un enseignement des langues de niveau international dans cinq langues majeures.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Notre équipe d'enseignants passionnés et expérimentés s'engage à transmettre non seulement des savoirs, mais aussi des méthodes de travail solides et une confiance durable. Nous allions rigueur académique et accompagnement personnalisé, adapté aux besoins de chaque élève.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Chaque année, nous guidons des centaines d'élèves vers la réussite, avec un taux de succès exceptionnel de 95% sur l'ensemble de nos programmes.
              </p>
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Les piliers de notre approche pédagogique
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Excellence",
                description: "Viser les meilleurs résultats avec des exigences élevées et un accompagnement bienveillant.",
                color: "red",
              },
              {
                icon: Heart,
                title: "Passion",
                description: "Transmettre l'amour du savoir, de la découverte et de l'apprentissage.",
                color: "blue",
              },
              {
                icon: Target,
                title: "Rigueur",
                description: "Une méthodologie structurée et un suivi régulier des progrès de chaque élève.",
                color: "red",
              },
              {
                icon: Users,
                title: "Proximité",
                description: "Un accompagnement personnalisé et une écoute active au service de la réussite.",
                color: "blue",
              },
            ].map((value, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-8 text-center hover:shadow-xl transition-shadow">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    value.color === "red" ? "bg-[#C41E3A]/10" : "bg-[#3559C3]/10"
                  }`}>
                    <value.icon className={value.color === "red" ? "text-[#C41E3A]" : "text-[#3559C3]"} size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Notre équipe */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Nos Enseignants
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Une équipe d'experts dévoués à votre réussite
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                role: "Baccalauréat Français",
                description: "Nos enseignants spécialisés dans le programme français maîtrisent l'intégralité du curriculum national. Expérimentés et passionnés, ils accompagnent chaque élève avec exigence et bienveillance.",
                color: "blue",
                svg: (
                  <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="8" width="48" height="36" rx="4" stroke="currentColor" strokeWidth="3" fill="none"/>
                    <line x1="8" y1="48" x2="56" y2="48" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    <line x1="20" y1="48" x2="20" y2="56" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    <line x1="44" y1="48" x2="44" y2="56" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    <line x1="14" y1="22" x2="50" y2="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <line x1="14" y1="30" x2="38" y2="30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                role: "Baccalauréat Tunisien",
                description: "Parfaitement formés au système éducatif tunisien, nos professeurs connaissent les exigences des épreuves nationales et guident les élèves de toutes les filières vers l'excellence.",
                color: "red",
                svg: (
                  <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 8 L56 20 L56 28 C56 42 46 54 32 58 C18 54 8 42 8 28 L8 20 Z" stroke="currentColor" strokeWidth="3" fill="none" strokeLinejoin="round"/>
                    <path d="M22 32 L29 39 L42 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                role: "Cours de Langues",
                description: "Nos enseignants de langues, hautement qualifiés et passionnés, transmettent leur maîtrise du Français, Anglais, Italien, Espagnol et Allemand avec une pédagogie moderne et efficace.",
                color: "blue",
                svg: (
                  <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="3" fill="none"/>
                    <ellipse cx="32" cy="32" rx="10" ry="22" stroke="currentColor" strokeWidth="2.5" fill="none"/>
                    <line x1="10" y1="22" x2="54" y2="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <line x1="10" y1="42" x2="54" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                ),
              },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className={`bg-white rounded-2xl p-8 border-t-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 ${
                  item.color === "red" ? "border-t-[#C41E3A]" : "border-t-[#3559C3]"
                }`}>
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    item.color === "red" ? "bg-[#C41E3A]/10 text-[#C41E3A]" : "bg-[#3559C3]/10 text-[#3559C3]"
                  }`}>
                    {item.svg}
                  </div>
                  <h3 className={`text-xl font-bold text-center mb-4 ${
                    item.color === "red" ? "text-[#C41E3A]" : "text-[#3559C3]"
                  }`}>{item.role}</h3>
                  <p className="text-gray-600 leading-relaxed text-center">{item.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="py-20 bg-gradient-to-br from-[#3559C3] to-[#C41E3A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 border-4 border-white/10 rounded-full" />
        <div className="absolute bottom-0 left-0 w-48 h-48 border-4 border-white/10 rounded-full" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Rejoignez G&G Academy
            </h2>
            <p className="text-xl text-white/90 mb-10">
              Bac Français · Bac Tunisien · Cours de Langues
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
