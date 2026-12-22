import Image, { generateStaticParams as ogStaticParams } from "./opengraph-image";
import { brand } from "@/content/site";

/**
 * Same dynamic image as this page's opengraph-image, so X/Twitter shows the loan's
 * own card instead of falling back to the site-wide twitter-image.png.
 * (Config is repeated, not re-exported: Next reads these exports statically.)
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.name}: loan help in Assam and the Northeast`;

export const generateStaticParams = ogStaticParams;

export default Image;
