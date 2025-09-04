import { Heart, Calendar, MapPin } from "lucide-react";
import PhotoUpload from "@/components/photo-upload";
import PhotoGallery from "@/components/photo-gallery";
import heroImage from "@assets/download (1)_1757022910350.jpeg";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-border" data-testid="header-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center">
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-pink-300" data-testid="text-couple-names">
                Gerardo & Maritza
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#upload" className="text-pink-300 hover:text-pink-400 font-medium transition-colors duration-300" data-testid="nav-upload">
                Subir Fotos
              </a>
              <a href="#gallery" className="text-pink-300 hover:text-pink-400 font-medium transition-colors duration-300" data-testid="nav-gallery">
                Galería
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-96 md:h-[70vh] overflow-hidden" data-testid="section-hero">
        <img 
          src={heroImage} 
          alt="Gerardo and Maritza wedding photo" 
          className="w-full h-full object-cover"
          data-testid="img-hero-wedding"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <h2 className="font-sweety text-4xl md:text-6xl lg:text-7xl font-bold" data-testid="text-our-special-day">
            Nuestro Día Especial
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Event Details Card */}
        <section id="event" className="mb-16" data-testid="section-event-details">
          <div className="bg-white rounded-lg shadow-lg p-8 floral-bg border border-border">
            <div className="text-center">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-6" data-testid="text-join-celebration">
                Únete a Nuestra Celebración
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <Calendar className="h-12 w-12 text-primary mb-4 mx-auto" data-testid="icon-calendar" />
                  <h4 className="font-serif text-xl font-semibold mb-2">Fecha</h4>
                  <p className="text-muted-foreground text-lg" data-testid="text-event-date">6 de Septiembre, 2025</p>
                </div>
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary mb-4 mx-auto" data-testid="icon-location" />
                  <h4 className="font-serif text-xl font-semibold mb-2">Ubicación</h4>
                  <p className="text-muted-foreground text-lg" data-testid="text-event-location">Los Lunas, Nuevo México</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Upload Section */}
        <div id="upload">
          <PhotoUpload />
        </div>

        {/* Photo Gallery */}
        <div id="gallery">
          <PhotoGallery />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12 mt-16 floral-bg" data-testid="footer-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-serif text-2xl font-bold text-pink-300 mb-4" data-testid="text-thank-you">
            Gracias por Celebrar con Nosotros
          </h3>
          <p className="text-muted-foreground mb-6" data-testid="text-presence-message">
            Tu presencia y recuerdos compartidos hacen nuestro día aún más especial
          </p>
          <div className="flex justify-center space-x-6 text-pink-300">
            <Heart className="h-8 w-8" data-testid="icon-heart-1" />
            <Heart className="h-8 w-8" data-testid="icon-heart-2" />
            <Heart className="h-8 w-8" data-testid="icon-heart-3" />
          </div>
          <p className="text-sm text-muted-foreground mt-8" data-testid="text-copyright">
            &copy; 2025 Gerardo & Maritza. Hecho con amor.
          </p>
        </div>
      </footer>
    </div>
  );
}
