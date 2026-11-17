import { useState, useCallback, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

import munchAmbiente1 from "@/assets/munch-ambiente-1.jpg";
import munchAmbiente2 from "@/assets/munch-ambiente-2.jpg";
import munchAmbiente3 from "@/assets/munch-ambiente-3.jpg";
import munchAmbiente4 from "@/assets/munch-ambiente-4.jpg";
import munchAmbiente5 from "@/assets/munch-ambiente-5.jpg";

const images = [
  { src: munchAmbiente1, alt: "Ambiente del Munch Barcelona - conversaciones en el bar" },
  { src: munchAmbiente2, alt: "Encuentro del Munch Barcelona - mesas compartidas" },
  { src: munchAmbiente3, alt: "Comunidad del Munch Barcelona - charlas tranquilas" },
  { src: munchAmbiente4, alt: "Munch Barcelona - espacio de conversación" },
  { src: munchAmbiente5, alt: "Munch Barcelona - materiales y preparativos del encuentro" },
];

export const MunchCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  // Auto-advance with pause option
  useEffect(() => {
    if (!api || isPaused) return;
    
    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // 5 seconds
    
    return () => clearInterval(interval);
  }, [api, isPaused]);

  const scrollTo = useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);

  return (
    <div 
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <Carousel
        setApi={setApi}
        opts={{
          align: "center",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {images.map((image, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 basis-full md:basis-3/4 lg:basis-2/3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 grayscale"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <CarouselPrevious 
          className="left-2 md:left-4 bg-card/80 backdrop-blur border-border hover:bg-primary hover:text-foreground"
          aria-label="Imagen anterior"
        />
        <CarouselNext 
          className="right-2 md:right-4 bg-card/80 backdrop-blur border-border hover:bg-primary hover:text-foreground"
          aria-label="Siguiente imagen"
        />
      </Carousel>
      
      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Indicadores de imagen">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              current === index 
                ? "bg-primary w-6" 
                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            role="tab"
            aria-selected={current === index}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Pause indicator */}
      {isPaused && (
        <p className="text-center text-xs text-muted-foreground mt-2">
          Auto-avance pausado
        </p>
      )}
    </div>
  );
};
