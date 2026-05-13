import { motion } from "framer-motion";

export default function LuxurySkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-secondary/30 via-muted/50 to-secondary/30 bg-[length:200%_100%] animate-shimmer" />
    </motion.div>
  );
}

