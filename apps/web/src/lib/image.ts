import { sanityClient } from "sanity:client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImage } from "@/types/sanity";

const builder = createImageUrlBuilder(sanityClient);

// Vi definierar en stabil typ lokalt för att undvika problem med djupa biblioteksimporter
interface LocalSanityImageSource {
  asset: {
    _ref?: string;
    _id?: string;
  };
}

export function urlFor(source: SanityImage) {
  return builder
    .image(source as unknown as LocalSanityImageSource)
    .auto("format")
    .quality(75);
}
