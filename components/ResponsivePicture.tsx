import { images, type ImageName } from "@/lib/images";

type Props = {
  name: ImageName;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ResponsivePicture({ name, alt, className, sizes = "100vw", priority = false }: Props) {
  const image = images[name];

  return (
    <picture className={className}>
      <source media="(max-width: 700px)" type="image/webp" srcSet={image.small.src} sizes={sizes} />
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
