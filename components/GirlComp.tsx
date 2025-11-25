import { cn } from "@/utils";
import { MotionValue, motion, useSpring, useTransform } from "framer-motion";
import WalkingGirl from "./WalkingGirl";

type IProps = {
  overallProgress: number;
  scrollYProgress: MotionValue<number>;
  activeSection: "group" | "floating" | "waking";
};

export default function GirlComp({
  scrollYProgress,
  overallProgress, // currently unused, but kept for future UI
  activeSection,   // same here
}: IProps) {
  // 🔧 Smooth the raw scroll so transitions between sections feel nicer
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  // 3 sections => 4 stops (start, after 1st, after 2nd, end)
  const stops = [0, 1 / 3, 2 / 3, 1];

  /**
   * SCALE
   * - Group (0 → 1/3): 1.5
   * - Floating (1/3 → 2/3): 1
   * - Walking (2/3 → 1): 1
   */
  const scale = useTransform(smoothProgress, stops, [1.5, 1.2, 1, 1]);

  /**
   * ROTATION
   * - Group: 0°
   * - Floating: 90°
   * - Walking: 0°
   */
  const rotate = useTransform(smoothProgress, stops, [0, -90, -45, 0]);

  /**
   * POSITION (x, y) relative to center
   * Parent is flex-center, so (x: 0, y: 0) is exactly middle of screen.
   *
   * X:
   * - Group:    0 (center)
   * - Floating: 0 (center)
   * - Walking:  -300 (push left)
   *
   * Y:
   * - Group:    +200 (towards bottom)
   * - Floating: 0    (center)
   * - Walking:  0    (center)
   */
  const x = useTransform(smoothProgress, stops, [0, 0, 0, -300]);
  const y = useTransform(smoothProgress, stops, [200, 200, 0, 0]);

  return (
    <div
      className={cn(
        "w-screen h-screen",
        "fixed inset-0",
        "pointer-events-none",
        "flex items-center justify-center",
        "z-10"
      )}
    >
      <motion.div
        style={{
          x,
          y,
          scale,
          rotate,
        }}
        // pointer-events-none so she never blocks scroll / clicks
        className="pointer-events-none"
      >
        <WalkingGirl />
      </motion.div>
    </div>
  );
}
