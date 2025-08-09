import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: MapPin,
      title: t("contact.address"),
      content: t("contact.addressText"),
      link: null,
    },
    {
      icon: Phone,
      title: t("contact.phone"),
      content: t("contact.phoneNumber"),
      link: "tel:+994XX-XXX-XXXX",
    },
    {
      icon: Clock,
      title: t("contact.hours"),
      content: `${t("contact.hoursWeekday")}\n${t("contact.hoursWeekend")}`,
      link: null,
    },
    {
      icon: Mail,
      title: t("contact.email"),
      content: t("contact.emailAddress"),
      link: "mailto:info@georgianpoint.az",
    },
  ];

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
              {t("contact.title")}
            </h1>
            <p className="text-xl text-cream/80 max-w-2xl mx-auto">
              {t("contact.subtitle")}
            </p>
            <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-playfair text-3xl font-bold text-gold mb-8">
                {t("contact.contactInfo")}
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-burgundy rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-6 w-6 text-cream" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gold mb-2">{info.title}</h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-cream/80 hover:text-gold transition-colors whitespace-pre-line"
                          data-testid={`link-${info.title.toLowerCase()}`}
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-cream/80 whitespace-pre-line">{info.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8"
              >
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+994XX-XXX-XXXX"
                  className="bg-burgundy hover:bg-burgundy/80 text-cream px-8 py-4 rounded-lg text-lg font-medium transition-colors duration-200 inline-flex items-center"
                  data-testid="button-call-order-contact"
                >
                  <Phone className="h-5 w-5 mr-3" />
                  {t("contact.callToOrder")}
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Map Placeholder */}
              <div className="bg-charcoal rounded-xl p-6 h-96 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-gold mx-auto mb-4" />
                  <h3 className="font-playfair text-2xl font-bold text-gold mb-2">
                    {t("contact.mapPlaceholder")}
                  </h3>
                  <p className="text-cream/80">{t("contact.mapComingSoon")}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Details Section */}
      <section className="py-20 bg-charcoal/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Location",
                description: "Conveniently located in the heart of Baku, near the historic Old City area.",
                icon: "📍",
              },
              {
                title: "Parking",
                description: "Ample parking available for guests with complimentary valet service.",
                icon: "🚗",
              },
              {
                title: "Accessibility",
                description: "Fully accessible restaurant with wheelchair-friendly entrance and facilities.",
                icon: "♿",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-burgundy/10 rounded-xl hover:bg-burgundy/20 transition-colors"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-playfair text-2xl font-bold text-gold mb-4">
                  {feature.title}
                </h3>
                <p className="text-cream/80 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
