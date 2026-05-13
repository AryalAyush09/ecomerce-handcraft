import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, Package, Search, ChevronDown, SlidersHorizontal, Grid, LayoutGrid } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ProductsSkeleton from "@/components/ProductsSkeleton";
import { publicProductService } from "@/services/publicProductService";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const activeCategory = searchParams.get("category") || "";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: () => publicProductService.getAll(),
    staleTime: 5 * 60 * 1000,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await fetch("http://localhost:8090/api/categories");
      const data = await res.json();
      return data.data || [];
    },
    staleTime: 10 * 60 * 1000,
  });

  const selectedCategory = categories?.find((cat: { id: number; name: string }) => cat.id.toString() === activeCategory);

  const filtered = !activeCategory
    ? products
    : products?.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      <section className="pt-16 lg:pt-20 pb-8 lg:pb-12 bg-warmWhite min-h-screen">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10 pb-8 border-b border-gold/10"
          >
            <p className="text-xs font-body tracking-[0.35em] text-deepBrown uppercase mb-3">
              Collection
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-deepBrown mb-4">
              Our Products
            </h1>
            {selectedCategory ? (
              <p className="text-sm text-gold-dark font-medium">
                {selectedCategory.name}
              </p>
            ) : (
              <p className="text-muted-foreground max-w-lg mx-auto font-body">
                Explore our curated collection of authentic Nepali handicrafts and pashmina,
                each piece crafted with devotion by skilled artisans.
              </p>
            )}
          </motion.div>

          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6"
          >
            {/* Category Filter */}
            <div className="relative w-full sm:w-auto" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 px-5 py-3 bg-warmWhite border border-gold/30 rounded-xl text-sm font-body font-medium tracking-wide transition-all duration-300 hover:border-gold hover:shadow-luxury-sm min-w-[220px] justify-between"
              >
                <span className="flex items-center gap-2">
                  <Search size={16} className="text-muted-foreground" />
                  {selectedCategory ? selectedCategory.name : "All Categories"}
                </span>
                <ChevronDown size={16} className={`text-muted-foreground transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && categories && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-warmWhite border border-gold/30 rounded-xl shadow-luxury overflow-hidden z-50"
                >
                  <button
                    onClick={() => {
                      setSearchParams({});
                      setIsDropdownOpen(false);
                    }}
                    className="w-full px-5 py-3 text-left text-sm font-body text-muted-foreground hover:bg-softBeige/50 hover:text-charcoal transition-colors"
                  >
                    All Categories
                  </button>
                  {categories.map((cat: { id: number; name: string }) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSearchParams({ category: cat.id.toString() });
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-5 py-3 text-left text-sm font-body text-muted-foreground hover:bg-softBeige/50 hover:text-charcoal transition-colors border-t border-gold/10"
                    >
                      {cat.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* View Mode Toggle & Count */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground font-body">
                {filtered?.length || 0} products
              </span>
              <div className="flex items-center gap-1 bg-softBeige/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-warmWhite shadow-sm" : "hover:bg-softBeige/30"}`}
                  aria-label="Grid view"
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-warmWhite shadow-sm" : "hover:bg-softBeige/30"}`}
                  aria-label="List view"
                >
                  <LayoutGrid size={18} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Error State */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-heading text-charcoal mb-2">Failed to load products</h3>
              <p className="text-muted-foreground mb-6">Please try again later</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 bg-deepBrown text-warmWhite rounded-xl font-body font-medium hover:bg-charcoal transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Products Grid */}
          {!isLoading && !error && filtered && filtered.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
              }`}
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <ProductCard product={product} index={i} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Empty State */}
          {!isLoading && !error && filtered && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-softBeige flex items-center justify-center mb-4">
                <Package className="w-8 h-8 text-deepBrown" />
              </div>
              <h3 className="text-xl font-heading text-charcoal mb-2">No products found</h3>
              <p className="text-muted-foreground">No products available in this category yet.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
