import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import { menuCategories } from "@/data/menuData";

export default function Menu() {
  const { t, i18n } = useTranslation();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  const getCurrentLanguage = () => {
    return i18n.language as 'en' | 'ru' | 'az';
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-deep-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gold mb-6">
              {t("menu.title")}
            </h1>
            <p className="text-xl text-cream/80 max-w-2xl mx-auto">
              {t("menu.subtitle")}
            </p>
            <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
          </motion.div>

          {/* Menu Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="menu-card bg-charcoal rounded-xl overflow-hidden"
              >
                <img
                  src={category.image}
                  alt={category.name[getCurrentLanguage()]}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-playfair text-2xl font-bold text-gold mb-3">
                    {category.name[getCurrentLanguage()]}
                  </h3>
                  <p className="text-cream/80 mb-4">
                    {t(`menu.categories.${category.id}.description`)}
                  </p>
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="flex items-center text-burgundy hover:text-gold transition-colors font-medium"
                    data-testid={`button-expand-${category.id}`}
                  >
                    {t("menu.viewItems")}
                    <motion.div
                      animate={{ rotate: expandedCategory === category.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="h-4 w-4 ml-2" />
                    </motion.div>
                  </button>

                  {/* Expanded Menu Items */}
                  <AnimatePresence>
                    {expandedCategory === category.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gold/20"
                      >
                        <div className="space-y-3">
                          {category.items.map((item, itemIndex) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: itemIndex * 0.1 }}
                              className="flex justify-between items-start"
                            >
                              <div className="flex-1">
                                <h4 className="font-medium text-cream">
                                  {item.name[getCurrentLanguage()]}
                                </h4>
                                <p className="text-sm text-cream/70">
                                  {item.description[getCurrentLanguage()]}
                                </p>
                              </div>
                              <span className="text-gold font-medium ml-4">
                                {item.price} AZN
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+994XX-XXX-XXXX"
              className="bg-burgundy hover:bg-burgundy/80 text-cream px-8 py-4 rounded-lg text-lg font-medium transition-colors duration-200 inline-flex items-center"
              data-testid="button-call-order-menu"
            >
              <Phone className="h-5 w-5 mr-3" />
              {t("menu.callToOrder")}
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
