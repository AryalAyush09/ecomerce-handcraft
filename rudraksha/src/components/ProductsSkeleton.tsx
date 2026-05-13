import { motion } from "framer-motion";

const ProductCardSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="bg-warmWhite rounded-2xl overflow-hidden shadow-sm border border-softBeige"
  >
    <div className="aspect-[3/4] bg-softBeige/40 animate-pulse" />
    <div className="p-5 lg:p-6 space-y-3">
      <div className="h-3 w-16 bg-softBeige/50 rounded-full animate-pulse" />
      <div className="h-6 w-3/4 bg-softBeige/50 rounded animate-pulse" />
      <div className="h-4 w-full bg-softBeige/30 rounded animate-pulse" />
      <div className="flex items-center gap-3 pt-1">
        <div className="h-7 w-24 bg-softBeige/50 rounded animate-pulse" />
        <div className="h-5 w-16 bg-softBeige/30 rounded animate-pulse" />
      </div>
      <div className="h-11 w-full bg-softBeige/50 rounded-xl animate-pulse mt-3" />
    </div>
  </motion.div>
);

const ProductsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {[...Array(8)].map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export default ProductsSkeleton;
