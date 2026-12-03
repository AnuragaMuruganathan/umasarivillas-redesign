import manifest from "@/public/images/manifest.json";

export const images = manifest;
export type ImageName = keyof typeof images;
