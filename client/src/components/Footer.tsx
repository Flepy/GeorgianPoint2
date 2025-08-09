import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Facebook, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const { t } = useTranslation();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/menu", label: t("nav.menu") },
    { href: "/gallery", label: t("nav.gallery") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="bg-charcoal py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="text-deep-black font-playfair font-bold text-xl">
                  GP
                </span>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl text-cream">
                  Georgian Point
                </h3>
                <p className="text-xs text-gold">{t("footer.tagline")}</p>
              </div>
            </div>
            <p className="text-cream/80 mb-4">{t("footer.description")}</p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-burgundy rounded-lg flex items-center justify-center hover:bg-burgundy/80 transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5 text-cream" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-burgundy rounded-lg flex items-center justify-center hover:bg-burgundy/80 transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5 text-cream" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-playfair text-xl font-bold text-gold mb-6">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`footer-link-${link.label.toLowerCase()}`}>
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="text-cream/80 hover:text-gold transition-colors cursor-pointer"
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-playfair text-xl font-bold text-gold mb-6">
              {t("footer.contactInfo")}
            </h4>
            <div className="space-y-3">
              <p className="text-cream/80">{t("contact.addressText")}</p>
              <p className="text-cream/80">
                {t("contact.phone")}:{" "}
                <a
                  href="tel:+994XX-XXX-XXXX"
                  className="hover:text-gold transition-colors"
                  data-testid="link-phone-footer"
                >
                  {t("contact.phoneNumber")}
                </a>
              </p>
              <p className="text-cream/80">
                {t("contact.email")}:{" "}
                <a
                  href="mailto:info@georgianpoint.az"
                  className="hover:text-gold transition-colors"
                  data-testid="link-email-footer"
                >
                  {t("contact.emailAddress")}
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-cream/20 mt-12 pt-8 text-center">
          <p className="text-cream/60">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
