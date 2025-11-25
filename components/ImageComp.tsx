import { cn } from "@/utils";
import Image from "next/image";
import { CSSProperties } from "react";

type IProps = {
  src: string;
  className?: string;
  alt?: string;
  draggable?: boolean;
  style?: CSSProperties;
};

const ImageComp: React.FC<IProps> = ({
  src,
  className,
  alt = "image",
  style,
  draggable = false,
}) => {
  return (
    <Image
      src={src}
      className={cn("select-none pointer-events-none", className)}
      alt={alt}
      fill
      style={{ objectFit: "cover", userSelect: "none", ...style }}
      priority
      draggable={draggable}
    />
  );
};

export default ImageComp;
