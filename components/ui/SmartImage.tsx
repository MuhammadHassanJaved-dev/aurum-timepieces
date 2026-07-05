"use client";
import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { FALLBACK } from "@/lib/data";

interface SmartImageProps extends Omit<ImageProps, "src"> {
  src: string;
}

export default function SmartImage({ src, alt, ...props }: SmartImageProps) {
  const fallback = FALLBACK[src] || src;
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallback)}
    />
  );
}
