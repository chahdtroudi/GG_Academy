import { ScrollFade } from "../components/ScrollFade";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    program: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Demande d'inscription — ${formData.program || "Programme non précisé"}`);
    const body = encodeURIComponent(
      `Prénom : ${formData.firstName}\nNom : ${formData.lastName}\nEmail : ${formData.email}\nTéléphone : ${formData.phone}\nProgramme souhaité : ${formData.program}\n\nMessage :\n${formData.message}`
    );
    window.open(`mailto:ggacademy26@gmail.com?subject=${subject}&body=${body}`, "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1579469856126-4b0713c8300e?w=1920"
            alt="Contact"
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
            Contactez-nous
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-light"
          >
            Nous sommes là pour vous accompagner vers la réussite
          </motion.p>
        </div>
      </section>

      {/* Informations de contact */}
      <section className="py-20 bg-gradient-to-b from-white to-[#BCCAD6]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: MapPin,
                title: "Adresse",
                content: "Avenue de l'UMA, Place de l'Équitation\nLa Soukra, Tunis 2036",
              },
              {
                icon: Phone,
                title: "Téléphone",
                content: "+216 23 792 753\nLun–Dim : 9h–20h",
              },
              {
                icon: Mail,
                title: "E-mail",
                content: "ggacademy26@gmail.com",
              },
              {
                icon: Clock,
                title: "Horaires",
                content: "Lundi – Dimanche\n9h00 – 20h00",
              },
            ].map((info, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-shadow">
                  <div className="w-16 h-16 bg-[#3559C3]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="text-[#3559C3]" size={28} />
                  </div>
                  <h3 className="font-bold text-[#111827] mb-2">{info.title}</h3>
                  <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed">
                    {info.content}
                  </p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire & Localisation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire de contact */}
            <ScrollFade direction="left">
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-[#111827] mb-6">
                  Envoyez-nous un message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors"
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors"
                      placeholder="+216 23 792 753"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Programme souhaité *
                    </label>
                    <select
                      name="program"
                      required
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors bg-white"
                    >
                      <option value="">Sélectionnez un programme</option>
                      <option value="bac-francais">Bac Français</option>
                      <option value="bac-tunisien">Bac Tunisien</option>
                      <option value="cours-de-langues">Cours de Langues</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#3559C3] focus:outline-none transition-colors resize-none"
                      placeholder="Décrivez vos objectifs et posez vos questions..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-lg font-bold hover:shadow-[0_0_30px_rgba(196,30,58,0.8)] transition-all hover:scale-105"
                  >
                    <Send size={20} />
                    Envoyer
                  </button>

                  {/* WhatsApp button */}
                  <a
                    href="https://wa.me/21623792753"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-all hover:scale-105"
                  >
                    <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49"/>
                    </svg>
                    Nous écrire sur WhatsApp
                  </a>
                </form>
              </div>
            </ScrollFade>

            {/* Localisation */}
            <ScrollFade direction="right">
              <div className="space-y-6">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
                  <h2 className="text-3xl font-bold text-[#111827] mb-6">
                    Notre emplacement
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Notre centre se situe à La Soukra, Avenue de l'UMA, Place de l'Équitation (2036), dans le même complexe que LC Waikiki. Facilement accessible, dans un cadre calme et studieux, idéal pour l'apprentissage.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-[#3559C3] flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="font-semibold text-[#111827]">Adresse</p>
                        <p className="text-gray-600">Avenue de l'UMA, Place de l'Équitation, La Soukra</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="text-[#C41E3A] flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="font-semibold text-[#111827]">Horaires d'ouverture</p>
                        <p className="text-gray-600">Lundi – Dimanche : 9h00 – 20h00</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carte */}
                <div className="relative h-80 rounded-2xl overflow-hidden border-2 border-gray-200">
                  <iframe
                    title="G&G Academy - Localisation"
                    src="https://www.google.com/maps?q=LC+Waikiki+La+Soukra,+Avenue+de+l'Union+du+Maghreb+Arabe,+La+Soukra,+Tunisie&output=embed"
                    className="w-full h-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Infos pratiques */}
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-[#111827] mb-4">Informations pratiques</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-l-[#3559C3] pl-4">
                      <p className="font-semibold text-[#111827] text-sm mb-1">Inscriptions</p>
                      <p className="text-gray-600 text-sm">Les inscriptions sont ouvertes toute l'année. Contactez-nous pour réserver votre place.</p>
                    </div>
                    <div className="border-l-4 border-l-[#C41E3A] pl-4">
                      <p className="font-semibold text-[#111827] text-sm mb-1">Taille des groupes</p>
                      <p className="text-gray-600 text-sm">Groupes restreints pour un suivi individualisé et une ambiance studieuse.</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* FAQ complète */}
      <section className="py-20 bg-[#BCCAD6]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFade>
            <h2 className="text-4xl font-bold text-center text-[#111827] mb-4">
              Questions fréquemment posées
            </h2>
            <p className="text-xl text-center text-gray-500 mb-16">
              Les réponses à vos principales questions
            </p>
          </ScrollFade>

          <div className="space-y-6">
            {[
              {
                question: "Quand puis-je m'inscrire ?",
                answer: "Les inscriptions sont ouvertes toute l'année. Contactez-nous par téléphone, WhatsApp ou via ce formulaire pour réserver votre place.",
              },
              {
                question: "Quelle est la taille des groupes ?",
                answer: "Nos groupes sont restreints (maximum 15 élèves) pour garantir un accompagnement personnalisé et une attention individuelle de qualité.",
              },
              {
                question: "Combien d'heures de cours par semaine ?",
                answer: "Nous proposons à partir de 2 heures par semaine et par matière. Le volume horaire est ajusté selon vos besoins et votre disponibilité.",
              },
              {
                question: "Les cours conviennent-ils à tous les niveaux en langues ?",
                answer: "Absolument. Nous accueillons tous les niveaux du A1 au C2. Une évaluation initiale est effectuée pour placer chaque élève dans le groupe qui lui correspond.",
              },
              {
                question: "Quelles filières du Bac Tunisien couvrez-vous ?",
                answer: "Nous préparons toutes les filières : Mathématiques, Sciences, Lettres, Économie & Gestion, Informatique et Technique.",
              },
              {
                question: "Comment se déroule le suivi des élèves ?",
                answer: "Chaque élève bénéficie d'un suivi individualisé avec des bilans réguliers. Nous communiquons avec les familles pour tenir tout le monde informé de la progression.",
              },
            ].map((faq, index) => (
              <ScrollFade key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-[#111827] mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
