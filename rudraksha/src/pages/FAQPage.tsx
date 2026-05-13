import Layout from "@/components/Layout";
import FAQSection from "@/components/FAQSection";
import { HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

const FAQPage = () => {
  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-warmWhite">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-softBeige mb-6">
              <HelpCircle size={32} className="text-gold" />
            </div>
            <p className="text-xs font-body tracking-[0.35em] text-deepBrown uppercase mb-3">Support</p>
            <h1 className="text-3xl lg:text-4xl font-heading text-deepBrown mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground font-body max-w-lg mx-auto">
              Everything you need to know about our authentic pashmina and handicrafts.
            </p>
          </motion.div>
          <FAQSection />
        </div>
      </section>
    </Layout>
  );
};

export default FAQPage;
