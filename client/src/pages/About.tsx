import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-charcoal/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gold mb-6">
              {t("about.title")}
            </h1>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Traditional Georgian feast with authentic dishes"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gold mb-6">
                Our Heritage
              </h2>
              <p className="text-lg text-cream/90 mb-6 leading-relaxed">
                {t("about.description1")}
              </p>
              <p className="text-lg text-cream/90 mb-8 leading-relaxed">
                {t("about.description2")}
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-6 bg-burgundy/20 rounded-lg">
                  <div className="text-4xl font-playfair font-bold text-gold mb-2">
                    15+
                  </div>
                  <div className="text-cream/80">{t("about.yearsExperience")}</div>
                </div>
                <div className="text-center p-6 bg-burgundy/20 rounded-lg">
                  <div className="text-4xl font-playfair font-bold text-gold mb-2">
                    50+
                  </div>
                  <div className="text-cream/80">{t("about.authenticDishes")}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 bg-deep-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gold mb-6">
                Master Chef
              </h2>
              <p className="text-lg text-cream/90 mb-6 leading-relaxed">
                Our head chef brings over two decades of experience from the
                kitchens of Tbilisi, ensuring every dish maintains the authentic
                flavors and traditional preparation methods of Georgian cuisine.
              </p>
              <p className="text-lg text-cream/90 leading-relaxed">
                From hand-pulled khinkali to wood-fired khachapuri, each recipe
                has been perfected through generations of culinary expertise and
                passion for Georgian gastronomy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Chef preparing traditional Georgian dish in kitchen"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-charcoal/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gold mb-6">
              Our Values
            </h2>
            <p className="text-xl text-cream/80 max-w-2xl mx-auto">
              What drives us to deliver authentic Georgian hospitality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Authenticity",
                description:
                  "Every recipe follows traditional Georgian methods, using imported spices and techniques passed down through generations.",
                icon: "🇬🇪",
              },
              {
                title: "Quality",
                description:
                  "We source the finest ingredients and maintain the highest standards in preparation and presentation.",
                icon: "⭐",
              },
              {
                title: "Hospitality",
                description:
                  "Georgian culture is built on warmth and generosity, values we bring to every guest experience.",
                icon: "❤️",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-burgundy/10 rounded-xl hover:bg-burgundy/20 transition-colors"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-playfair text-2xl font-bold text-gold mb-4">
                  {value.title}
                </h3>
                <p className="text-cream/80 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
