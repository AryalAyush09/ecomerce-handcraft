import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Clock, Sparkles } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+44 7XXX XXXXXX", description: "Mon-Fri, 9AM-6PM GMT" },
    { icon: Mail, label: "Email", value: "info@himalayacrafts.com", description: "We reply within 24 hours" },
    { icon: MapPin, label: "Location", value: "Kathmandu, Nepal", description: "Heart of the Himalayas" },
  ];

  return (
    <Layout>
      <section className="relative py-16 lg:py-28 overflow-hidden bg-warmWhite">
        {/* Decorative background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-softBeige/20 via-warmWhite to-warmWhite" />

        <div className="container relative mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 mb-6"
            >
              <Sparkles size={12} className="text-gold" />
              <span className="text-xs font-heading tracking-[0.2em] text-gold uppercase">Get in Touch</span>
            </motion.div>

            <h1 className="text-4xl lg:text-5xl font-heading mb-4">
              <span className="text-deepBrown">Contact</span>{" "}
              <span className="text-gradient-gold">Us</span>
            </h1>
            <p className="text-muted-foreground font-body max-w-xl mx-auto text-lg">
              Have questions about our authentic pashmina and handicrafts? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="bg-warmWhite rounded-2xl border border-gold/10 p-6 lg:p-8 shadow-luxury">
                <h2 className="text-xl font-heading text-deepBrown mb-2">Send a Message</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Fill out the form below and we'll get back to you shortly.
                </p>
                <ContactForm />
              </div>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="bg-warmWhite rounded-xl border border-gold/10 p-5 hover:border-gold/30 transition-all duration-300 group shadow-luxury-sm hover:shadow-luxury"
                  >
                    <div className="w-11 h-11 rounded-lg bg-softBeige flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-300">
                      <item.icon size={20} className="text-deepBrown group-hover:text-charcoal" />
                    </div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1 font-body">{item.label}</p>
                    <p className="text-sm font-heading text-deepBrown mb-1">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>

              {/* Map Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="bg-warmWhite rounded-2xl border border-gold/10 overflow-hidden shadow-luxury"
              >
                <div className="p-4 border-b border-gold/10 flex items-center gap-2">
                  <MapPin size={16} className="text-gold" />
                  <span className="text-sm font-heading text-deepBrown">Our Atelier</span>
                </div>
                <div className="aspect-[16/9] sm:aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d317715.7119263355!2d-0.38178107698614075!3d51.52873519756609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2s!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Location"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
