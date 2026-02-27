export interface SanityImage {
  _type: "image";
  asset: {
    _ref?: string;
    _id?: string;
    _type?: string;
    url?: string;
    extension?: string;
    metadata?: {
      dimensions?: {
        width: number;
        height: number;
        aspectRatio: number;
      };
    };
  };
  hotspot?: {
    _type: "sanity.imageHotspot";
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    _type: "sanity.imageCrop";
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  alt?: string;
  maxWidth?: number;
  maxHeight?: number;
}

export interface NavItem {
  title: string;
  path: string;
}

export interface Settings {
  title?: string;
  logo?: SanityImage;
  email?: string;
  mainNav?: NavItem[];
}
