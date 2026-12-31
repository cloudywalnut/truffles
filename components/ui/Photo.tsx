import Image from "next/image";
import type { Photo as PhotoData } from "@/content/photos";

type Props = { photo: PhotoData; sizes: string; ratio?: string; preload?: boolean; caption?: boolean };

export function Photo({ photo, sizes, ratio = "16 / 9", preload, caption = true }: Props) {
  return (
    <figure className="photo" style={{ aspectRatio: ratio }}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        quality={90}
        preload={preload}
        style={{ objectPosition: photo.position }}
      />
      {caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}
