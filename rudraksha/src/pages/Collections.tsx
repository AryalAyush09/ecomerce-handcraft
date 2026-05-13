import Layout from "@/components/Layout";
import Products from "@/pages/Products";
import { motion } from "framer-motion";

const Collections = () => (
  <Layout>
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-body tracking-[0.3em] text-primary uppercase mb-3">Collections</p>
          <h1 className="text-3xl lg:text-4xl font-heading text-gradient-gold">Exquisite Collections</h1>
          <p className="text-muted-foreground font-body mt-3 max-w-md mx-auto text-sm">
            Discover our carefully curated collections of sacred Rudraksha beads and spiritual jewelry.
          </p>
        </div>
        <Products />
      </div>
    </motion.div>
  </Layout>
);

export default Collections;