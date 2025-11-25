"use client";

import { cn } from "@/utils";
import {
  motion,
  useAnimationControls,

} from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const LoadingScreen: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const bgControl = useAnimationControls();

  useEffect(() => {
    const loader = setTimeout(() => {
      setLoaded(true);
    }, 10);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const hideLoadingScreen = setTimeout(() => {
      bgControl.start({
        opacity: 0,
        transition: { duration: 2, delay: 0.1, ease: [0.76, 0, 0.24, 1] },
      });
    }, 2000);

    return () => {
      clearTimeout(loader);
      clearTimeout(hideLoadingScreen);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen z-1000 pointer-events-none in">
      <motion.div
        animate={bgControl}
        className={cn(
          "w-screen h-screen relative flex-center z-1000",
          "bg-white"
        )}
      >
        <div className="relative w-max scale-75">
             <div
                className={cn(
                  "w-[200px] aspect-square relative",
                  "overflow-hidden flex items-start",
                )}
              >
                <Image
                  src="/loading.webp"
                  className={cn("select-none pointer-events-none")}
                  alt="walking"
                  style={{
                    objectFit: "cover",
                    userSelect: "none",
                    width: "100%",
                  }}
                  width={300}
                  height={300}
                  priority
                  draggable={false}
                />
              </div>
          </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
