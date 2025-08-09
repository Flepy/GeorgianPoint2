import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ChevronDown, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center hero-bg"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380')",
          }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {t("hero.title").split("Georgian Point")[0]}
              <span className="text-gold">Georgian Point</span>
              {t("hero.title").split("Georgian Point")[1]}
            </h1>
            <p className="text-xl md:text-2xl text-cream/90 mb-8 leading-relaxed">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/menu" data-testid="button-view-menu">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-burgundy hover:bg-burgundy/80 text-cream px-8 py-4 rounded-lg text-lg font-medium transition-colors duration-200 cursor-pointer inline-block"
                >
                  {t("hero.viewMenu")}
                </motion.span>
              </Link>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+994XX-XXX-XXXX"
                className="border-2 border-gold text-gold hover:bg-gold hover:text-deep-black px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200 inline-flex items-center justify-center"
                data-testid="button-call-order"
              >
                <Phone className="h-5 w-5 mr-2" />
                {t("hero.callToOrder")}
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="h-8 w-8 text-gold" />
        </motion.div>
      </section>

      {/* Quick About Section */}
      <section className="py-20 bg-charcoal/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gold mb-6">
                {t("about.title")}
              </h2>
              <p className="text-lg text-cream/90 mb-6 leading-relaxed">
                {t("about.description1")}
              </p>
              <p className="text-lg text-cream/90 mb-8 leading-relaxed">
                {t("about.description2")}
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-playfair font-bold text-gold mb-2">
                    15+
                  </div>
                  <div className="text-cream/80">{t("about.yearsExperience")}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-playfair font-bold text-gold mb-2">
                    50+
                  </div>
                  <div className="text-cream/80">{t("about.authenticDishes")}</div>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/about" data-testid="button-learn-more">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="bg-burgundy hover:bg-burgundy/80 text-cream px-6 py-3 rounded-lg font-medium transition-colors duration-200 cursor-pointer inline-block"
                  >
                    Learn More
                  </motion.span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Traditional Georgian feast with authentic dishes"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
