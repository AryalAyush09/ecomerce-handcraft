import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { galleryApi, GalleryImage } from "@/services/galleryApi";
import GalleryItem from "@/components/GalleryItem";
import GalleryModal from "@/components/GalleryModal";
import { useState } from "react";

const OurCraft = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: images,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["gallery"],
    queryFn: galleryApi.getAll,
    staleTime: 5 * 60 * 1000,
  });

  const activeImages = images?.filter((img: GalleryImage) => img.isActive !== false) || [];
  const sortedImages = [...activeImages].sort((a, b) => a.displayOrder - b.displayOrder);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleNavigate = (newIndex: number) => {
    setSelectedIndex(newIndex);
  };

  return (
    <Layout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-body tracking-[0.3em] text-primary uppercase mb-3">Our Craft</p>
            <h1 className="text-3xl lg:text-4xl font-heading text-gradient-gold">The Art of Creation</h1>
            <p className="text-muted-foreground font-body mt-3 max-w-md mx-auto text-sm">
              Explore the sacred process behind our Rudraksha beads and spiritual jewelry, where ancient traditions meet mindful craftsmanship.
            </p>
          </div>
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 animate-spin">
                <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
                  <path d="M12 6v6M12 12l4-4" strokeLinecap="square"/>
                </svg>
              </div>
              <p className="text-sm text-muted-foreground">Loading gallery...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                <svg className="h-8 w-8 text-destructive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M15.9 6.3A8.98 8.98 0 006 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-1.71-.41-3.33-1.1-4.79"/>
                  <line x1="18" y1="9" x2="18" y2="9.01"/>
                  <line x1="12" y1="18" x2="12.01" y2="18"/>
                </svg>
              </div>
              <p className="text-sm text-muted-foreground text-center max-w-md">
                Failed to load gallery. Please check your connection and try again.
              </p>
            </div>
          ) : sortedImages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <svg className="h-8 w-8 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8.41 8.41l1.59 1.59M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <p className="text-sm text-muted-foreground text-center max-w-md">
                No gallery images available yet. Please check back soon.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {sortedImages.map((image, index) => (
                  <motion.div
                    key={image.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button 
                      onClick={() => handleImageClick(index)}
                      className="group relative overflow-hidden rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      <img 
                        src={image.imageUrl} 
                        alt={`Craft process ${index + 1}`} 
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-sm font-medium">
                        View Process
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center text-sm text-muted-foreground">
                Each image represents a step in our sacred crafting process, from selecting the finest Rudraksha beads to the final blessing ceremony.
              </div>
            </>
          )}
          
          {/* Gallery Modal */}
          {isModalOpen && selectedIndex !== null && sortedImages[selectedIndex] && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="relative max-w-[90vw] max-h-[90vh]">
                <button 
                  onClick={handleCloseModal}
                  className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white/80 hover:bg-white/30 hover:text-white transition-all duration-200 flex items-center justify-center"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
                
                <img 
                  src={sortedImages[selectedIndex].imageUrl} 
                  alt={`Craft process ${selectedIndex + 1}`} 
                  className="rounded-lg border border-white/20 max-h-[80vh] object-contain"
                />
                
                {sortedImages.length > 1 && (
                  <>
                    <button 
                      onClick={() => handleNavigate((selectedIndex - 1 + sortedImages.length) % sortedImages.length)}
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white/80 hover:bg-white/30 hover:text-white transition-all duration-200"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M15 18l-6-6 6-6"/>
                      </svg>
                    </button>
                    <button 
                      onClick={() => handleNavigate((selectedIndex + 1) % sortedImages.length)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white/80 hover:bg-white/30 hover:text-white transition-all duration-200"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 6l6 6-6 6"/>
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </Layout>
  );
};

export default OurCraft;