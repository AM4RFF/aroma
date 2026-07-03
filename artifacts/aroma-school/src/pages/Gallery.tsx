import React from 'react';
import { useListGallery } from '@workspace/api-client-react';
import { Loader2, Image as ImageIcon, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
const heroCampusImg = "https://www.aromaschool.edu.np/wp-content/uploads/2021/06/design23-1-scaled.jpg";

export default function Gallery() {
  const { data: images, isLoading } = useListGallery();
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [selectedCaption, setSelectedCaption] = React.useState<string | null>(null);
  const [activeCategory, setActiveCategory] = React.useState<string>('All');

  const categories = React.useMemo(() => {
    if (!images) return ['All'];
    const cats = new Set(images.map(img => img.category).filter(Boolean) as string[]);
    return ['All', ...Array.from(cats)];
  }, [images]);

  const filteredImages = React.useMemo(() => {
    if (!images) return [];
    if (activeCategory === 'All') return images;
    return images.filter(img => img.category === activeCategory);
  }, [images, activeCategory]);

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-background">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroCampusImg} 
            alt="Gallery" 
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">School Gallery</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            A visual journey through life at Aroma English Secondary School.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : !images || images.length === 0 ? (
            <div className="text-center py-24 bg-muted/30 rounded-2xl border border-dashed border-border">
              <ImageIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">No Images Yet</h3>
              <p className="text-muted-foreground">Check back soon for photos of our campus and events.</p>
            </div>
          ) : (
            <>
              {/* Filters */}
              {categories.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                        activeCategory === cat 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-primary'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              {/* Masonry-style Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                {filteredImages.map((image, index) => {
                  // Create some variation in aspect ratios
                  const isLarge = index % 7 === 0;
                  const isWide = index % 5 === 0 && !isLarge;
                  const isTall = index % 4 === 0 && !isLarge && !isWide;

                  return (
                    <div 
                      key={image.id}
                      className={`relative overflow-hidden rounded-xl group cursor-pointer bg-muted ${
                        isLarge ? 'md:col-span-2 md:row-span-2' : 
                        isWide ? 'md:col-span-2 row-span-1' : 
                        isTall ? 'col-span-1 row-span-2' : 'col-span-1 row-span-1'
                      }`}
                      onClick={() => {
                        setSelectedImage(image.url);
                        setSelectedCaption(image.caption || null);
                      }}
                    >
                      <img 
                        src={image.url} 
                        alt={image.caption || "School gallery image"} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        {image.category && (
                          <span className="text-secondary text-xs font-bold uppercase tracking-wider mb-1">
                            {image.category}
                          </span>
                        )}
                        {image.caption && (
                          <p className="text-white font-medium text-sm line-clamp-2">
                            {image.caption}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] md:max-w-[85vw] max-h-[95vh] p-1 bg-black/95 border-none shadow-2xl overflow-hidden flex flex-col">
          <DialogTitle className="sr-only">Image View</DialogTitle>
          <DialogDescription className="sr-only">View full size image</DialogDescription>
          
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 bg-black/50 text-white p-2 rounded-full hover:bg-white hover:text-black transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="relative flex-1 flex items-center justify-center min-h-[50vh] p-4">
            {selectedImage && (
              <img 
                src={selectedImage} 
                alt={selectedCaption || "Full size"} 
                className="max-w-full max-h-[80vh] object-contain rounded-sm"
              />
            )}
          </div>
          
          {selectedCaption && (
            <div className="bg-black/90 p-4 text-center text-white/90 border-t border-white/10">
              <p className="text-lg font-medium">{selectedCaption}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
