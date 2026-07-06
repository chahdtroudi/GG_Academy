import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { Globe, Award, Users, Clock, CheckCircle, Flag } from "lucide-react";
import { Link } from "react-router";

export function LanguagesPage() {
  const languages = [
    {
      name: "Français",
      code: "FR",
      levels: "A1 → C2",
      color: "blue",
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=600",
      description: "Langue maternelle ou étrangère, communication orale et écrite, culture francophone. Tous niveaux.",
    },
    {
      name: "Anglais",
      code: "EN",
      levels: "A1 → C2",
      color: "red",
      image: "https://images.unsplash.com/photo-1598981457915-aea220950616?w=600",
      description: "Anglais général, professionnel et académique. Préparation aux examens internationaux.",
    },
    {
      name: "Italien",
      code: "IT",
      levels: "A1 → C2",
      color: "blue",
      image: "https://images.unsplash.com/photo-1579469856126-4b0713c8300e?w=600",
      description: "Conversation, grammaire et culture italienne. Enseigné par des professeurs hautement qualifiés.",
    },
    {
      name: "Espagnol",
      code: "ES",
      levels: "A1 → C2",
      color: "red",
      image: "https://images.unsplash.com/photo-1511173843779-5bb77b48c7ff?w=600",
      description: "Espagnol général et académique pour tous les niveaux, du grand débutant à l'avancé.",
    },
    {
      name: "Allemand",
      code: "DE",
      levels: "A1 → C2",
      color: "blue",
      image: "https://images.unsplash.com/photo-1602470708453-122a60d19f5d?w=600",
      description: "Langue et culture germaniques enseignées avec une pédagogie moderne et progressive.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920"
            alt="Cours de Langues"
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
            Cours de Langues
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Français · Anglais · Italien · Espagnol · Allemand
          </motion.p>
        </div>
      </section>

      {/* Présentation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollFade direction="left">
              <Globe className="text-[#3559C3] mb-6" size={64} />
              <h2 className="text-4xl font-bold text-[#111827] mb-6">
                Maîtrisez de nouvelles langues
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Nos programmes de langues sont dispensés par des enseignants hautement qualifiés et passionnés, maîtrisant parfaitement les langues qu'ils enseignent. Nous proposons des cours complets pour tous les niveaux, des grands débutants aux apprenants avancés.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Que vous appreniez pour voyager, évoluer professionnellement ou vous enrichir personnellement, notre approche communicative et interactive garantit une progression rapide et des compétences concrètes.
              </p>
            </ScrollFade>
            <ScrollFade direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#3559C3]/10 to-[#C41E3A]/10 rounded-2xl p-6 text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-[#3559C3] to-[#C41E3A] bg-clip-text text-transparent mb-2">5</p>
                  <p className="text-gray-700 font-semibold">Langues</p>
                </div>
                <div className="bg-gradient-to-br from-[#C41E3A]/10 to-[#3559C3]/10 rounded-2xl p-6 text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-[#C41E3A] to-[#3559C3] bg-clip-text text-transparent mb-2">6</p>
                  <p className="text-gray-700 font-semibold">Niveaux CECRL</p>
                </div>
                <div className="bg-gradient-to-br from-[#3559C3]/10 to-[#C41E3A]/10 rounded-2xl p-6 text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-[#3559C3] to-[#C41E3A] bg-clip-text text-transparent mb-2">A1</p>
                  <p className="text-gray-700 font-semibold">Niveau débutant</p>
                </div>
                <div className="bg-gradient-to-br from-[#C41E3A]/10 to-[#3559C3]/10 rounded-2xl p-6 text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-[#C41E3A] to-[#3559C3] bg-clip-text text-transparent mb-2">C2</p>
                  <p className="text-gray-700 font-semibold">Niveau avancé</p>
                </div>
              </div>
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* Langues disponibles */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Langues disponibles
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Tous niveaux · Du A1 au C2 · Enseignants qualifiés et passionnés
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {languages.map((lang, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className={`group relative rounded-2xl overflow-hidden border-4 transition-all hover:shadow-2xl ${
                  lang.color === "red"
                    ? "border-[#C41E3A]/20 hover:border-[#C41E3A]"
                    : "border-[#3559C3]/20 hover:border-[#3559C3]"
                }`}>
                  <div className="relative h-44">
                    <img
                      src={lang.image}
                      alt={lang.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t transition-opacity ${
                      lang.color === "red"
                        ? "from-[#C41E3A]/90 to-transparent"
                        : "from-[#3559C3]/90 to-transparent"
                    }`} />
                    {/* Language code badge instead of emoji */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-5xl font-black text-white/90 tracking-widest`}>{lang.code}</span>
                    </div>
                  </div>
                  <div className="bg-white p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-bold text-[#111827]">{lang.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        lang.color === "red"
                          ? "bg-[#C41E3A] text-white"
                          : "bg-[#3559C3] text-white"
                      }`}>
                        {lang.levels}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{lang.description}</p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi apprendre avec nous */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-16">
              Pourquoi apprendre une langue avec nous ?
            </h2>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Enseignants experts et passionnés",
                description: "Nos professeurs maîtrisent parfaitement les langues qu'ils enseignent et transmettent leur passion avec une pédagogie moderne et bienveillante.",
                color: "blue",
              },
              {
                icon: Award,
                title: "Progression garantie",
                description: "Une méthode éprouvée et un suivi personnalisé pour une progression concrète et mesurable, quel que soit votre point de départ.",
                color: "red",
              },
              {
                icon: Globe,
                title: "Méthode communicative",
                description: "L'accent est mis sur la communication orale et écrite dans des situations réelles, pour une maîtrise authentique de la langue.",
                color: "blue",
              },
              {
                icon: Clock,
                title: "Horaires flexibles",
                description: "Cours disponibles le matin, l'après-midi et le soir pour s'adapter à votre emploi du temps.",
                color: "red",
              },
              {
                icon: CheckCircle,
                title: "Tous niveaux acceptés",
                description: "Des grands débutants (A1) aux apprenants avancés (C2), nous accueillons tout le monde et adaptons l'enseignement.",
                color: "blue",
              },
              {
                icon: Flag,
                title: "Immersion culturelle",
                description: "Au-delà de la langue, découvrez la culture, les coutumes et les traditions de chaque pays pour une compréhension complète.",
                color: "red",
              },
            ].map((item, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className={`bg-white rounded-2xl p-8 border-l-8 transition-all hover:shadow-xl ${
                  item.color === "red" ? "border-l-[#C41E3A]" : "border-l-[#3559C3]"
                }`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    item.color === "red" ? "bg-[#C41E3A]/10" : "bg-[#3559C3]/10"
                  }`}>
                    <item.icon className={item.color === "red" ? "text-[#C41E3A]" : "text-[#3559C3]"} size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#3559C3] to-[#C41E3A] relative overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white/10 rounded-full" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollFade>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Commencez votre parcours linguistique
            </h2>
            <p className="text-xl text-white/90 mb-10">
              Choisissez parmi 5 langues et débutez votre apprentissage dès aujourd'hui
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
