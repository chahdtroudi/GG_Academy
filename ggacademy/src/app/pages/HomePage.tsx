import { motion } from "motion/react";
import { ScrollFade } from "../components/ScrollFade";
import { Counter } from "../components/Counter";
import { ParallaxSection } from "../components/ParallaxSection";
import { GraduationCap, Globe, Award, Users, Target, Shield, Star, Trophy, ChevronRight } from "lucide-react";
import { Link } from "react-router";

export function HomePage() {
  const programs = [
    {
      title: "Baccalauréat Français",
      description: "Préparation complète au programme français. Toutes matières. Suivi individualisé.",
      subjects: ["Maths", "Physique", "SVT", "Histoire-Géo", "Philosophie", "Français"],
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=800",
      link: "/french-bac",
      buttonLabel: "Voir le programme",
    },
    {
      title: "Baccalauréat Tunisien",
      description: "Préparation adaptée au système tunisien. Toutes sections.",
      subjects: ["Sciences", "Lettres", "Économie", "Informatique", "Technique"],
      icon: Award,
      image: "https://images.unsplash.com/photo-1598981457915-aea220950616?w=800",
      link: "/tunisian-bac",
      buttonLabel: "Voir le programme",
    },
    {
      title: "Cours de Langues",
      description: "Français, Anglais, Italien, Espagnol, Allemand. Tous niveaux.",
      subjects: ["FR", "EN", "IT", "ES", "DE"],
      icon: Globe,
      image: "https://images.unsplash.com/photo-1579469856126-4b0713c8300e?w=800",
      link: "/languages",
      buttonLabel: "Voir les cours",
    },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
    "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600",
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
  ];

  const testimonials = [
    {
      name: "Yasmine Trabelsi",
      program: "Baccalauréat Français",
      text: "Grâce à G&G Academy, j'ai obtenu 18/20 en français. Les enseignants sont exceptionnels et la méthode vraiment efficace.",
    },
    {
      name: "Mohamed Aziz Belhaj",
      program: "Baccalauréat Tunisien",
      text: "Une préparation rigoureuse qui m'a permis d'intégrer la Faculté de Médecine de Tunis. Je recommande vivement à tous les élèves qui visent l'excellence !",
    },
    {
      name: "Nour Ben Romdhane",
      program: "Cours de Langues — Allemand",
      text: "J'ai atteint le niveau B2 en allemand en seulement un an. L'accompagnement personnalisé de G&G Academy m'a aidée à intégrer une université en Allemagne.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - NO LOGO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1680120009274-b5a2ce42cd41?w=1920"
            alt="Étudiants en cours"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#3559C3]/85 via-[#3559C3]/75 to-[#C41E3A]/70" />
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#C41E3A]/30 via-transparent to-[#3559C3]/30"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          {/* Decorative circles */}
          <div className="absolute top-24 right-24 w-72 h-72 border-2 border-white/10 rounded-full" />
          <div className="absolute top-36 right-36 w-48 h-48 border border-white/8 rounded-full" />
          <div className="absolute bottom-36 left-28 w-56 h-56 border-2 border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <ParallaxSection speed={0.3}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-10 tracking-tight leading-tight"
            >
              Préparez-vous à l'Excellence
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5"
            >
              <a
                href="#programmes"
                className="group inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-full text-lg font-bold hover:shadow-[0_0_40px_rgba(196,30,58,0.8)] transition-all hover:scale-105 border-2 border-white/20"
              >
                Nos Programmes
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={22} />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-10 py-5 bg-transparent text-white rounded-full text-lg font-semibold hover:bg-white/10 transition-all border-2 border-[#3559C3]/80 hover:border-white/50 backdrop-blur-sm"
              >
                Nous Contacter
              </Link>
            </motion.div>
          </ParallaxSection>
        </div>


      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-gradient-to-b from-white to-[#BCCAD6]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3559C3]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C41E3A]/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollFade>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              <div className="group hover:scale-110 transition-transform">
                <Counter to={500} suffix="+" className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-[#C41E3A] to-[#A01729] bg-clip-text text-transparent mb-3" />
                <p className="text-xl text-[#111827] font-semibold">Élèves accompagnés</p>
              </div>
              <div className="group hover:scale-110 transition-transform">
                <Counter to={5} suffix="" className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-[#3559C3] to-[#2a47a0] bg-clip-text text-transparent mb-3" />
                <p className="text-xl text-[#111827] font-semibold">Langues enseignées</p>
              </div>
              <div className="group hover:scale-110 transition-transform">
                <Counter to={95} suffix="%" className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-[#C41E3A] to-[#A01729] bg-clip-text text-transparent mb-3" />
                <p className="text-xl text-[#111827] font-semibold">Taux de réussite</p>
              </div>
              <div className="group hover:scale-110 transition-transform">
                <Counter to={3} suffix="" className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-[#3559C3] to-[#2a47a0] bg-clip-text text-transparent mb-3" />
                <p className="text-xl text-[#111827] font-semibold">Programmes disponibles</p>
              </div>
            </div>
          </ScrollFade>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#111827] mb-4">
              Pourquoi choisir G&G Academy ?
            </h2>
            <p className="text-lg text-center text-gray-500 mb-20 max-w-2xl mx-auto">
              Une institution académique de référence, au service de l'excellence.
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Enseignants experts", description: "Professeurs qualifiés et expérimentés, passionnés par la réussite de leurs élèves.", color: "blue" },
              { icon: Award, title: "Double système Bac", description: "Maîtrise des deux systèmes : Baccalauréat Français ET Baccalauréat Tunisien.", color: "red" },
              { icon: Globe, title: "5 langues vivantes", description: "Français, Anglais, Italien, Espagnol, Allemand enseignés par des locuteurs experts.", color: "blue" },
              { icon: Target, title: "Suivi personnalisé", description: "Accompagnement individuel adapté aux objectifs et au rythme de chaque élève.", color: "red" },
              { icon: Trophy, title: "Résultats prouvés", description: "Plus de 95% de taux de réussite sur l'ensemble de nos programmes.", color: "blue" },
              { icon: Shield, title: "Environnement premium", description: "Cadre d'apprentissage moderne, stimulant et parfaitement adapté à la concentration.", color: "red" },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className={`group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all hover:-translate-y-3 cursor-pointer border-l-8 border-2 border-gray-100 ${
                  item.color === "red"
                    ? "border-l-[#C41E3A] hover:shadow-[0_0_30px_rgba(196,30,58,0.2)]"
                    : "border-l-[#3559C3] hover:shadow-[0_0_30px_rgba(53,89,195,0.2)]"
                }`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all ${
                    item.color === "red"
                      ? "bg-[#C41E3A]/10 group-hover:bg-[#C41E3A]"
                      : "bg-[#3559C3]/10 group-hover:bg-[#3559C3]"
                  }`}>
                    <item.icon className={`transition-colors ${
                      item.color === "red" ? "text-[#C41E3A] group-hover:text-white" : "text-[#3559C3] group-hover:text-white"
                    }`} size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-24 bg-[#BCCAD6]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#111827] mb-4">
              Notre Environnement
            </h2>
          </ScrollFade>
        </div>

        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...galleryImages, ...galleryImages].map((img, index) => (
              <div key={index} className="flex-shrink-0 w-96 h-64 rounded-2xl overflow-hidden relative group">
                <img src={img} alt={`Galerie ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className={`absolute inset-0 transition-opacity ${
                  index % 2 === 0 ? "bg-[#3559C3]/0 group-hover:bg-[#3559C3]/25" : "bg-[#C41E3A]/0 group-hover:bg-[#C41E3A]/25"
                }`} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Nos Programmes */}
      <section id="programmes" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#111827] mb-4">
              Nos Programmes
            </h2>
            <p className="text-lg text-center text-gray-500 mb-20 max-w-2xl mx-auto">
              Une offre académique complète pour chaque parcours d'excellence.
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="group relative rounded-2xl overflow-hidden border-4 border-transparent hover:border-[#C41E3A] transition-all shadow-lg hover:shadow-2xl">
                  <div className="relative h-72">
                    <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3559C3]/90 via-[#3559C3]/40 to-transparent" />
                    <div className="absolute inset-0 bg-[#C41E3A]/0 group-hover:bg-[#C41E3A]/50 transition-colors duration-500" />
                    <div className="absolute top-6 left-6">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <program.icon className="text-[#3559C3]" size={28} />
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-8">
                    <h3 className="text-2xl font-bold text-[#111827] mb-3">{program.title}</h3>
                    <p className="text-gray-600 mb-5 leading-relaxed">{program.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {program.subjects.map((subject, i) => (
                        <span key={i} className="px-3 py-1 bg-[#BCCAD6]/30 text-[#3559C3] rounded-full text-sm font-semibold">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={program.link}
                      className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-lg font-bold hover:shadow-[0_0_20px_rgba(196,30,58,0.6)] transition-all hover:scale-105"
                    >
                      {program.buttonLabel}
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Méthode — Z-INDEX CRITICAL FIX */}
      <section className="py-24 bg-[#BCCAD6]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#111827] mb-20">
              Notre Méthode
            </h2>
          </ScrollFade>

          <div className="relative">
            {/* Vertical Line — rendered first, stays BEHIND circles (z-index: 0) */}
            <motion.div
              className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-[#3559C3] via-[#C41E3A] to-[#3559C3]/20 hidden md:block"
              style={{ zIndex: 0 }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            />

            {/* Steps — higher z-index so circles always appear on top */}
            <div className="space-y-12" style={{ position: "relative", zIndex: 10 }}>
              {[
                { step: "01", title: "Évaluation initiale", description: "Test de niveau et entretien personnalisé pour définir le point de départ.", color: "blue" },
                { step: "02", title: "Programme sur mesure", description: "Cours élaborés selon les objectifs et le profil de chaque élève.", color: "red" },
                { step: "03", title: "Suivi régulier", description: "Bilans hebdomadaires et ajustements pédagogiques continus.", color: "blue" },
                { step: "04", title: "Préparation aux examens", description: "Exercices type, annales, simulations d'épreuves complètes.", color: "red" },
                { step: "05", title: "Résultats", description: "Suivi des performances et célébration des réussites de nos élèves.", color: "blue" },
              ].map((item, index) => (
                <ScrollFade key={index} delay={index * 0.1} direction={index % 2 === 0 ? "left" : "right"}>
                  <div className="flex items-start gap-8">
                    {/* Circle — z-index 20 ensures it stays on top of the line */}
                    <div
                      className={`flex-shrink-0 w-20 h-20 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg ${
                        item.color === "red"
                          ? "bg-gradient-to-br from-[#C41E3A] to-[#A01729]"
                          : "bg-gradient-to-br from-[#3559C3] to-[#2a47a0]"
                      }`}
                      style={{ position: "relative", zIndex: 20 }}
                    >
                      {item.step}
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow border-2 border-gray-100">
                      <h3 className="text-xl font-bold text-[#111827] mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#111827] mb-4">
              Témoignages
            </h2>
            <p className="text-lg text-center text-gray-500 mb-20">
              Ce que disent nos élèves
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-gradient-to-br from-white to-[#BCCAD6]/20 border-2 border-[#3559C3]/15 hover:border-[#C41E3A]/40 rounded-2xl p-8 hover:shadow-2xl transition-all">
                  <div className="text-5xl font-serif bg-gradient-to-r from-[#3559C3] to-[#C41E3A] bg-clip-text text-transparent mb-4">"</div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">{testimonial.text}</p>
                  <div className="border-t-2 border-[#BCCAD6] pt-4">
                    <p className="font-bold text-[#111827]">{testimonial.name}</p>
                    <p className="text-[#C41E3A] font-semibold text-sm">{testimonial.program}</p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3559C3] via-[#2a47a0] to-[#C41E3A]" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#C41E3A]/40 via-[#3559C3]/20 to-[#C41E3A]/40"
          animate={{ x: ["-50%", "50%"] }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute top-10 right-20 w-64 h-64 border-4 border-white/15 rounded-full" />
        <div className="absolute bottom-10 left-20 w-48 h-48 border-4 border-white/15 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/5 rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <ScrollFade>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Prêt à exceller ?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-14 font-light">
              Rejoignez les élèves de G&G Academy.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-full text-xl font-bold hover:shadow-[0_0_60px_rgba(196,30,58,1)] transition-all hover:scale-110 border-4 border-white/30"
              >
                S'inscrire maintenant
                <ChevronRight className="group-hover:translate-x-2 transition-transform" size={26} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-full text-lg font-semibold hover:bg-white/20 transition-all border-2 border-white/30"
              >
                En savoir plus
              </Link>
            </div>
          </ScrollFade>
        </div>
      </section>
    </div>
  );
}
