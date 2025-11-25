import { cn } from "@/utils";

type IProps = {
    progress?: number;
}
export default function FloatingSection({}: IProps) {
  return (<section className={cn(
    "w-screen h-screen",
    "flex-center bg-gray-100"
  )}>
    <h2>Floating Section</h2>
  </section>)
}
