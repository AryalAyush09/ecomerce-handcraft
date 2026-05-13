import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductResponse } from "@/lib/types";

interface ProductCardProps {
  product: ProductResponse;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const images = product.images && product.images.length > 0
    ? product.images
    : ["https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=600&q=80"];
  const hasMultipleImages = images.length > 1;
  const hasDiscount = product.discountPercentage && product.discountPercentage > 0;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-warmWhite rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500 border border-softBeige"
    >
      {/* Image Container */}
      <Link to={`/products/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-softBeige/30">
        {images.map((img, idx) => (
          <motion.img
            key={idx}
            src={img}
            alt={idx === 0 ? product.name : `${product.name} ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            loading={idx === 0 ? "lazy" : "lazy"}
            initial={false}
            animate={{ scale: idx === 0 && currentImageIndex === idx ? 1 : 1 }}
            whileHover={{ scale: idx === currentImageIndex ? 1.05 : 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ))}

        {/* Discount Badge */}
        {hasDiscount && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 left-4 bg-deepBrown text-warmWhite text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-lg shadow-md z-10"
          >
            -{product.discountPercentage}%
          </motion.span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
            isWishlisted
              ? "bg-red-500 text-white shadow-lg"
              : "bg-warmWhite/90 backdrop-blur-sm text-charcoal hover:bg-warmWhite hover:text-red-500"
          }`}
          aria-label="Add to wishlist"
        >
          <Heart size={18} className={isWishlisted ? "fill-current" : ""} />
        </button>

        {/* Navigation Arrows for Multiple Images */}
        {hasMultipleImages && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-warmWhite hover:text-deepBrown transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-warmWhite hover:text-deepBrown transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
            >
              <ChevronRight size={16} />
            </button>
            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentImageIndex ? "bg-gold w-4" : "bg-white/50"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Quick View Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20"
        >
          <Link
            to={`/products/${product.id}`}
            className="flex items-center justify-center gap-2 bg-warmWhite/98 backdrop-blur-md text-charcoal py-3 rounded-xl font-body font-semibold text-xs tracking-wider uppercase hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-luxury"
          >
            <Eye size={14} />
            <span>Quick View</span>
          </Link>
        </motion.div>
      </Link>

      {/* Product Info */}
      <div className="p-5 lg:p-6">
        {/* Category */}
        <p className="text-[10px] font-body tracking-[0.2em] text-gold-dark uppercase mb-2">
          {typeof product.category === 'string' ? product.category.replace(/-/g, ' ') : 'Category'}
        </p>

        {/* Title */}
        <h3 className="font-heading text-lg lg:text-xl text-charcoal mb-2 line-clamp-1 group-hover:text-deepBrown transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed font-body">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-5">
          <span className="text-2xl font-heading font-bold text-gold">
            ${hasDiscount ? Number(product.discountedPrice).toFixed(2) : Number(product.price).toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through font-body">
              ${Number(product.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* View Details Button */}
        <Link
          to={`/products/${product.id}`}
          className="flex items-center justify-center gap-2 w-full border-2 border-gold/30 text-charcoal py-3 rounded-xl text-xs font-body font-semibold tracking-wider uppercase hover:border-gold hover:bg-gold transition-all duration-300 group"
        >
          <ShoppingBag size={14} />
          <span>View Details</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
