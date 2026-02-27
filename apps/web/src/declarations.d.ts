declare module "photoswipe-dynamic-caption-plugin" {
  export interface Slide {
    data: {
      caption?: string;
      [key: string]: unknown;
    };
  }

  export interface PhotoSwipeDynamicCaptionOptions {
    type?: "auto" | "below" | "aside";
    captionElement?: string;
    captionContent?: (slide: Slide) => string | undefined;
    mobileLayoutBreakpoint?: number;
    typeRatio?: number;
    mobileCaptionOverlap?: number;
  }

  export default class PhotoSwipeDynamicCaption {
    constructor(pswp: unknown, options: PhotoSwipeDynamicCaptionOptions);
  }
}
