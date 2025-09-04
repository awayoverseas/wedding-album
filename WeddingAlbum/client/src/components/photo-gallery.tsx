import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import PhotoModal from "@/components/photo-modal";
import { Images } from "lucide-react";
import type { Photo } from "@shared/schema";

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const { data: photos, isLoading, error } = useQuery<Photo[]>({
    queryKey: ["/api/photos"],
  });

  if (isLoading) {
    return (
      <section data-testid="section-photo-gallery-loading">
        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-4">
            Galería de Bodas
          </h3>
          <p className="text-muted-foreground text-lg">
            Hermosos momentos capturados por nuestros seres queridos
          </p>
        </div>
        
        <div className="masonry-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="masonry-item">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <Skeleton className="w-full h-64" />
                <div className="p-4">
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section data-testid="section-photo-gallery-error">
        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-4">
            Galería de Bodas
          </h3>
          <p className="text-red-500">Error al cargar las fotos. Por favor intenta más tarde.</p>
        </div>
      </section>
    );
  }

  if (!photos || photos.length === 0) {
    return (
      <section data-testid="section-photo-gallery-empty">
        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-4">
            Galería de Bodas
          </h3>
          <p className="text-muted-foreground text-lg">
            Hermosos momentos capturados por nuestros seres queridos
          </p>
        </div>
        
        <div className="text-center py-16" data-testid="div-empty-gallery">
          <Images className="h-16 w-16 text-muted-foreground mb-4 mx-auto" />
          <h4 className="font-serif text-2xl font-semibold mb-2">Aún No Hay Fotos</h4>
          <p className="text-muted-foreground">¡Sé el primero en compartir un hermoso recuerdo!</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section data-testid="section-photo-gallery">
        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-4" data-testid="text-gallery-title">
            Galería de Bodas
          </h3>
          <p className="text-muted-foreground text-lg" data-testid="text-gallery-subtitle">
            Hermosos momentos capturados por nuestros seres queridos ({photos.length} photo{photos.length !== 1 ? 's' : ''})
          </p>
        </div>
        
        <div className="masonry-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="masonry-item" data-testid={`div-photo-${photo.id}`}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <button
                  onClick={() => setSelectedPhoto(photo)}
                  className="w-full text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  data-testid={`button-photo-${photo.id}`}
                >
                  <img 
                    src={`/api/uploads/${photo.filename}`} 
                    alt={photo.originalName}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-photo-${photo.id}`}
                  />
                </button>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground" data-testid={`text-uploader-${photo.id}`}>
                    Subido por {photo.uploaderName}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1" data-testid={`text-date-${photo.id}`}>
                    {new Date(photo.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
}
