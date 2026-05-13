import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ShoppingBag,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Shield,
  Truck,
  RotateCcw,
  ZoomIn,
  X,
  Minus,
  Plus,
  Star,
  Check
} from "lucide-react";
import Layout from "@/components/Layout";
import { publicProductService } from "@/services/publicProductService";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product-detail", id],
    queryFn: async () => {
      const result = await publicProductService.getDetail(Number(id));
      return result;
    },
    enabled: !!id,
    retry: 1,
    retryDelay: 1000,
  });

  const { data: allProducts } = useQuery({
    queryKey: ["products"],
    queryFn: () => publicProductService.getAll(),
    staleTime: 5 * 60 * 1000,
  });

  const related = allProducts?.filter(
    (p) => p.category === product?.category && p.id !== product.id
  ).slice(0, 4) || [];

  const handleAddToCart = () => {
    if (product) {
      toast.success(`${product.name} added to cart!`, {
        description: "Continue shopping or proceed to checkout",
      });
    }
  };

  const tabContent = {
    description: (
      <div className="prose prose-sm max-w-none font-body text-muted-foreground leading-relaxed">
        <p>{product?.longDescription || product?.description}</p>
      </div>
    ),
    craftsmanship: (
      <div className="space-y-4">
        <h3 className="font-heading text-lg text-charcoal">Our Craftsmanship</h3>
        <p className="text-muted-foreground leading-relaxed">
          Every piece is handcrafted by skilled artisans in Nepal using centuries-old techniques.
          Our master weavers have dedicated their lives to preserving the ancient art of pashmina
          and Himalayan handicraft making.
        </p>
        <ul className="space-y-2 mt-4">
          {["Traditional hand-spun techniques", "Natural dye processes", "Ethical sourcing", "Fair trade practices"].map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <Check size={16} className="text-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
    shipping: (
      <div className="space-y-4">
        <h3 className="font-heading text-lg text-charcoal">Shipping & Returns</h3>
        <div className="grid gap-4">
          <div className="border border-gold/20 rounded-lg p-4 bg-softBeige/20">
            <h4 className="font-heading text-charcoal mb-2">Free Worldwide Shipping</h4>
            <p className="text-sm text-muted-foreground">
              Complimentary tracked shipping on all orders over $200.
              Standard delivery: 7-14 business days.
            </p>
          </div>
          <div className="border border-gold/20 rounded-lg p-4 bg-softBeige/20">
            <h4 className="font-heading text-charcoal mb-2">30-Day Returns</h4>
            <p className="text-sm text-muted-foreground">
              Not completely satisfied? Return within 30 days for a full refund.
              Items must be unworn with original tags.
            </p>
          </div>
        </div>
      </div>
    ),
    reviews: (
      <div className="space-y-4">
        <h3 className="font-heading text-lg text-charcoal">Customer Reviews</h3>
        <p className="text-muted-foreground">No reviews yet. Be the first to review this product.</p>
        <button className="px-6 py-2 bg-deepBrown text-warmWhite rounded-lg font-body text-sm hover:bg-charcoal transition-colors">
          Write a Review
        </button>
      </div>
    ),
  };

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-warmWhite min-h-screen">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="animate-pulse">
              <div className="h-4 w-32 bg-softBeige rounded mb-8" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="aspect-square bg-softBeige/50 rounded-2xl animate-pulse" />
                <div className="space-y-4">
                  <div className="h-4 w-24 bg-softBeige rounded animate-pulse" />
                  <div className="h-10 w-3/4 bg-softBeige rounded animate-pulse" />
                  <div className="h-6 w-32 bg-softBeige rounded animate-pulse" />
                  <div className="h-32 w-full bg-softBeige rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4 mx-auto">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-heading text-charcoal mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="inline-flex items-center gap-2 text-deepBrown hover:text-gold-dark font-body">
            <ArrowLeft size={14} /> Back to Products
          </Link>
        </div>
      </Layout>
    );
  }

  const hasDiscount = product.discountPercentage && product.discountPercentage > 0;
  const images = product.images && product.images.length > 0
    ? product.images
    : ["https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=800&q=80"];

  return (
    <Layout>
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-warmWhite min-h-screen">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-deepBrown mb-6 font-body transition-colors group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Back to Products
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div
                className={`relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden bg-softBeige/50 border border-gold/10 cursor-zoom-in ${
                  isZoomed ? "cursor-zoom-out" : ""
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={images[selectedImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    style={{
                      transform: isZoomed ? "scale(1.5)" : "scale(1)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </AnimatePresence>

                {hasDiscount && (
                  <div className="absolute top-4 left-4 bg-deepBrown text-warmWhite text-sm font-bold px-4 py-2 rounded-lg shadow-lg">
                    -{product.discountPercentage}% OFF
                  </div>
                )}

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsWishlisted(!isWishlisted);
                    }}
                    className={`w-10 h-10 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all ${
                      isWishlisted ? "text-red-500" : "text-charcoal hover:text-red-500"
                    }`}
                  >
                    <Heart size={18} className={isWishlisted ? "fill-current" : ""} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:text-deepBrown"
                  >
                    <Share2 size={18} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:text-deepBrown"
                  >
                    <ZoomIn size={18} />
                  </motion.button>
                </div>

                {/* Image Navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-warmWhite/95 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-md"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-warmWhite/95 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-md"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Zoom indicator */}
                {isZoomed && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsZoomed(false);
                    }}
                    className="absolute top-4 right-24 w-8 h-8 bg-charcoal/80 text-warmWhite rounded-full flex items-center justify-center"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                        selectedImageIndex === idx
                          ? 'border-gold shadow-lg shadow-gold/20'
                          : 'border-softBeige hover:border-gold/50 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Category */}
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-softBeige text-deepBrown text-xs font-medium rounded-full uppercase tracking-wider">
                  {typeof product.category === 'string' ? product.category.replace(/-/g, ' ') : 'Category'}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-gold fill-gold" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">(0 reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-heading text-charcoal leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-4 pt-2">
                <span className="text-3xl lg:text-4xl font-heading font-bold text-gold">
                  ${Number(hasDiscount ? product.discountedPrice : product.price).toFixed(2)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ${Number(product.price).toFixed(2)}
                    </span>
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-medium rounded">
                      Save ${(Number(product.price) - Number(product.discountedPrice)).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground font-body leading-relaxed">
                {product.description}
              </p>

              {/* Quality Features */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-gold/10">
                <div className="flex flex-col items-center text-center p-3 bg-softBeige/30 rounded-xl">
                  <Shield className="w-6 h-6 text-deepBrown mb-2" />
                  <span className="text-[10px] font-body text-muted-foreground uppercase tracking-wider">Authenticity<br/>Certificate</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-softBeige/30 rounded-xl">
                  <Truck className="w-6 h-6 text-deepBrown mb-2" />
                  <span className="text-[10px] font-body text-muted-foreground uppercase tracking-wider">Insured<br/>Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-softBeige/30 rounded-xl">
                  <RotateCcw className="w-6 h-6 text-deepBrown mb-2" />
                  <span className="text-[10px] font-body text-muted-foreground uppercase tracking-wider">30-Day<br/>Returns</span>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity Selector */}
                <div className="flex items-center bg-softBeige/30 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-deepBrown hover:bg-warmWhite rounded-lg transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-heading text-lg font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-deepBrown hover:bg-warmWhite rounded-lg transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-3 bg-gold text-charcoal px-10 py-4 rounded-xl font-body font-semibold text-sm tracking-[0.1em] uppercase hover:bg-gold-light transition-all duration-500 shadow-luxury-sm hover:shadow-luxury group"
                >
                  <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
                  <span>Add to Cart</span>
                </button>
              </div>

              {/* Assurance Points */}
              <div className="space-y-2.5 pt-4">
                {[
                  "100% authentic pashmina with certification",
                  "Handcrafted by skilled Nepalese artisans",
                  "Ethically sourced and fair trade",
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check size={16} className="text-gold" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="pt-8">
                <div className="flex border-b border-gold/20 gap-8">
                  {["description", "craftsmanship", "shipping", "reviews"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-4 text-sm font-body tracking-wider uppercase transition-colors relative ${
                        activeTab === tab
                          ? "text-deepBrown font-semibold"
                          : "text-muted-foreground hover:text-charcoal"
                      }`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <div className="py-6 min-h-[150px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {tabContent[activeTab as keyof typeof tabContent]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 lg:mt-28"
            >
              <h2 className="text-2xl font-heading text-deepBrown mb-8">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.id}`}
                    className="group bg-warmWhite rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500 border border-softBeige"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={p.images?.[0]}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading text-charcoal mb-1 line-clamp-1 group-hover:text-gold-dark transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-gold font-semibold">
                        ${Number(p.discountedPrice || p.price).toFixed(2)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
