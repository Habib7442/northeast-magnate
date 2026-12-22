import { sizedPhoto, type CardPhoto } from "@/components/sections/shared/PhotoCard";

/**
 * About hero photo.
 * TODO: about-advisor.png isn't in public/images/raw yet. Until it is, the hero
 * uses the "How it works" advisor photo. Once the file is added and `pnpm images`
 * has run, switch to: sizedPhoto("about-advisor", [640, 1024], { width: 1024, height: 1280 })
 * (check the source's real size).
 */
export const ABOUT_PHOTO: CardPhoto = {
  avif: "/images/how-advisor.avif",
  webp: "/images/how-advisor.webp",
  src: "/images/how-advisor.webp",
  width: 1024,
  height: 1536,
  position: "center 30%",
};

export { sizedPhoto };
