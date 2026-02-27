import { useCallback, useEffect, useRef, useState } from "react";
import Masonry from "react-masonry-css";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import type PhotoSwipe from "photoswipe";

interface CustomSlideData {
  caption?: string;
}

export interface ArchiveImage {
  _id: string;
  title?: string;
  date?: string;
  image: SanityImage;
}

import { urlFor } from "@/lib/image";
import type { SanityImage } from "@/types/sanity";
import { sanityClient } from "sanity:client";

interface Props {
  initialImages: ArchiveImage[];
  imagesPerPage?: number;
}

export default function ImageArchive({
  initialImages,
  imagesPerPage = 12,
}: Props) {
  const [images, setImages] = useState<ArchiveImage[]>(initialImages);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialImages.length >= imagesPerPage);

  const observerTarget = useRef<HTMLDivElement>(null);

  // Filter out images without assets
  const validImages = images?.filter((img) => img?.image?.asset) || [];

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("sv-SE", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (_e) {
      return dateStr;
    }
  };

  // Infinite Scroll Logic
  const fetchMoreImages = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const lastDate = images[images.length - 1]?.date || "";
    const lastId = images[images.length - 1]?._id || "";

    try {
      const query = `*[_type == "archiveImage" && (date < $lastDate || (date == $lastDate && _id < $lastId))] | order(date desc, _id desc)[0...$limit] {
        _id,
        title,
        "date": coalesce(date, image.asset->metadata.exif.DateTimeOriginal, _createdAt),
        image {
          ...,
          asset->
        }
      }`;

      const nextBatch = await sanityClient.fetch(query, {
        lastDate,
        lastId,
        limit: imagesPerPage,
      });

      if (nextBatch.length > 0) {
        setImages((prev) => [...prev, ...nextBatch]);
        setHasMore(nextBatch.length === imagesPerPage);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching more images:", error);
    } finally {
      setIsLoading(false);
    }
  }, [images, isLoading, hasMore, imagesPerPage]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          fetchMoreImages();
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [fetchMoreImages, hasMore]);

  if (!validImages || validImages.length === 0) return null;

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 2,
  };

  return (
    <div>
      <Gallery
        options={{
          padding: { top: 10, bottom: 10, left: 10, right: 10 },
          showHideAnimationType: "zoom",
        }}
        plugins={(pswp) => {
          // Use the internal pswp instance events for maximum stability
          pswp.on("afterInit", () => {
            const pswpInstance = (pswp as unknown as { pswp: PhotoSwipe }).pswp;
            if (!pswpInstance) return;

            // Create caption element manually if it doesn't exist
            let captionEl = document.querySelector(
              ".pswp__custom-caption",
            ) as HTMLElement;
            if (!captionEl) {
              captionEl = document.createElement("div");
              captionEl.className = "pswp__custom-caption";
              const container =
                document.querySelector(".pswp") || document.body;
              container.appendChild(captionEl);
            }

            const updateCaption = () => {
              const currSlide = pswpInstance.currSlide;
              if (currSlide?.data) {
                const data = currSlide.data as CustomSlideData;
                captionEl.innerHTML = `<div class="pswp-caption-inner">${data.caption || ""}</div>`;
              }
            };

            pswpInstance.on("change", updateCaption);
            // Run once immediately
            updateCaption();

            // Clean up on close
            pswpInstance.on("destroy", () => {
              captionEl.remove();
            });
          });
        }}
      >
        {/* Masonry Layout using react-masonry-css */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex -ml-4 md:-ml-6 w-auto"
          columnClassName="pl-4 md:pl-6 bg-clip-padding"
        >
          {validImages.map((img, index) => {
            const imageKey = img._id || `archive-img-${index}`;
            const dimensions = img.image.asset?.metadata?.dimensions;
            const width = dimensions?.width || 1200;
            const height = dimensions?.height || 800;

            const titleHtml = img.title
              ? `<h3 class="font-heading italic text-white text-lg md:text-2xl tracking-tight">${img.title}</h3>`
              : "";
            const dateHtml = img.date
              ? `<p class="text-[10px] md:text-xs font-semibold text-white/70 uppercase tracking-[0.2em] mt-1">${formatDate(img.date)}</p>`
              : "";
            const captionHtml = `${titleHtml}${dateHtml}`;

            return (
              <div key={imageKey} className="mb-4 md:mb-6">
                <Item
                  original={urlFor(img.image).width(2000).url()}
                  thumbnail={urlFor(img.image).width(600).url()}
                  width={width}
                  height={height}
                  caption={captionHtml}
                  alt={img.title || "Arkivbild"}
                >
                  {({ ref, open }) => (
                    <button
                      ref={ref as (instance: HTMLButtonElement | null) => void}
                      type="button"
                      onClick={open}
                      className="group relative w-full overflow-hidden bg-slate-100 shadow-md hover:shadow-lg transition-all duration-500 border-8 border-white block"
                    >
                      <img
                        src={urlFor(img.image).width(450).url()}
                        alt={img.title || "Arkivbild"}
                        width={
                          img.image.asset?.metadata?.dimensions?.width || 450
                        }
                        height={
                          img.image.asset?.metadata?.dimensions?.height || 300
                        }
                        className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-500" />
                    </button>
                  )}
                </Item>
              </div>
            );
          })}
        </Masonry>
      </Gallery>

      {/* Infinite Scroll Trigger */}
      <div
        ref={observerTarget}
        className="h-20 flex items-center justify-center mt-12"
      >
        {isLoading && (
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
          </div>
        )}
        {!hasMore && validImages.length > 0 && (
          <p className="text-slate-400 italic text-sm">
            Alla bilder har laddats.
          </p>
        )}
      </div>
    </div>
  );
}
