import { cn } from "@/utils";
import Image from "next/image";

type IProps = {
  className?: string;
};
export default function WalkingGirl({className}: IProps) {
  return (
    <div className={cn(
        "w-[500px] aspect-[1.2] relative",
        "overflow-hidden flex items-start",
        "bg-red-500",
        className
    )}>
      <Image
        src="/loading.webp"
        className={cn("select-none pointer-events-none")}
        alt="walking"
        style={{ objectFit: "cover", userSelect: "none", width: "100%" }}
        width={300}
        height={300}
        priority
        draggable={false}
      />
    </div>
  );
}
