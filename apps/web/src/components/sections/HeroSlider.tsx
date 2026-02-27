import { useEffect, useState } from "react";
import { urlFor } from "@/lib/image";
import type { SanityImage } from "@/types/sanity";

interface Props {
  images: SanityImage[];
  firstImageOptimizedUrl?: string;
}

export default function HeroSlider({ images, firstImageOptimizedUrl }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReady, setIsMounted] = useState(false);

  // Filter out images without assets to prevent TypeErrors
  const validImages = images?.filter((img) => img?.asset) || [];

  useEffect(() => {
    setIsMounted(true);
    if (validImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    }, 5000); // Växla var 5:e sekund

    return () => clearInterval(interval);
  }, [validImages.length]);

  if (validImages.length === 0) return null;

  return (
    <div
      className={`relative w-full h-full transition-opacity duration-700 ${isReady ? "opacity-100" : "opacity-0"}`}
    >
      {validImages.map((image, index) => {
        const imageKey = image.asset._ref || image.asset._id || index;

        // Generera srcset för att matcha Hero.astro
        const srcset = `${urlFor(image).width(400).url()} 400w, ${urlFor(image).width(800).url()} 800w, ${urlFor(image).width(1200).url()} 1200w`;

        // För den första bilden använder vi URL:en från Astro om den finns, annars faller vi tillbaka till Sanity-URL
        const src =
          index === 0 && firstImageOptimizedUrl
            ? firstImageOptimizedUrl
            : urlFor(image).width(1000).url();

        return (
          <div
            key={imageKey}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={src}
              srcSet={srcset}
              sizes="(max-width: 768px) 100vw, 50vw"
              alt={image.alt || `Hero bild ${index + 1}`}
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              width={image.asset?.metadata?.dimensions?.width || 1200}
              height={image.asset?.metadata?.dimensions?.height || 800}
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}

      {/* Indikator-prickar om fler än 1 bild */}
      {validImages.length > 1 && (
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {validImages.map((image, index) => {
            const dotKey = image.asset._ref || image.asset._id || index;
            return (
              <button
                key={`dot-${dotKey}`}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                  index === currentIndex ? "w-6 bg-white" : "bg-white/50"
                }`}
                aria-label={`Visa bild ${index + 1} av ${validImages.length}`}
                aria-current={index === currentIndex ? "true" : "false"}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
