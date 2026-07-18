import type { ImageMetadata } from "astro";

import project1Img from "@/assets/photos/hero.jpg";
import project2Img from "@/assets/photos/photo-7.jpg";
import project3Img from "@/assets/photos/photo-4.jpg";
import project4Img from "@/assets/photos/photo-8.jpg";
import project5Img from "@/assets/photos/photo-6.jpg";
import project6Img from "@/assets/photos/photo-9.jpg";
import project7Img from "@/assets/photos/photo-3.jpg";
import project8Img from "@/assets/photos/photo-5.jpg";
import project9Img from "@/assets/photos/photo-2.jpg";
import project10Img from "@/assets/photos/photo-11.jpg";

export interface GalleryProject {
  readonly id: string;
  readonly image: ImageMetadata;
  readonly tools: readonly string[];
}

export const galleryPhotos: readonly GalleryProject[] = [
  { id: "aegis", image: project1Img, tools: ["Photoshop", "Blender"] },
  { id: "whispering-grove", image: project2Img, tools: ["ZBrush", "Photoshop"] },
  { id: "neon-nomad", image: project3Img, tools: ["Photoshop"] },
  { id: "sol-6", image: project4Img, tools: ["Illustrator", "Blender"] },
  { id: "abyssal-monarch", image: project5Img, tools: ["ZBrush", "Substance Painter"] },
  { id: "voxel-vandal", image: project6Img, tools: ["Blender", "MagicaVoxel"] },
  { id: "valkyrie", image: project7Img, tools: ["Photoshop"] },
  { id: "alchemist", image: project8Img, tools: ["Photoshop"] },
  { id: "synthwave-ronin", image: project9Img, tools: ["Photoshop"] },
  { id: "broken-mirror", image: project10Img, tools: ["Photoshop", "Blender"] },
];
