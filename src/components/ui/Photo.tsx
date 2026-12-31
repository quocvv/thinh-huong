import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper: giữ độ nét tối đa (quality 95) cho ảnh cưới độ phân giải cao.
 */
export function Photo(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return (
    <Image
      quality={props.quality ?? 95}
      {...props}
      unoptimized={props.unoptimized ?? src.endsWith(".svg")}
      alt={props.alt}
    />
  );
}
