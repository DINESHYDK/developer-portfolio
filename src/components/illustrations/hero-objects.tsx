import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/utils/cn";

import balloon from "@/assets/hero-balloon.svg?url";
import cube from "@/assets/hero-cube.svg?url";
import robot from "@/assets/hero-robot.svg?url";
import timer from "@/assets/hero-timer.svg?url";
import trackpad from "@/assets/hero-trackpad.svg?url";

/**
 * Hero illustrations: one object per project, plus contest balloons.
 * Decorative (the projects are listed further down), so hidden from
 * screen readers. Their own motion lives inside the SVG files.
 */
interface HeroObject {
  src: string;
  /** Offset of the top-left corner from the centre of the hero, in px */
  x: number;
  y: number;
  width: number;
  /** How far it drifts with the cursor, in px. Closer objects move more. */
  depth: number;
  /** Sits above the greeting, so it's dropped on short windows */
  top?: boolean;
}

const OBJECTS: HeroObject[] = [
  { src: balloon, x: -630, y: -190, width: 90, depth: 10 },
  { src: timer, x: 150, y: -308, width: 100, depth: 14, top: true },
  { src: robot, x: 440, y: -300, width: 150, depth: 24, top: true },
  { src: trackpad, x: -50, y: 192, width: 200, depth: 18 },
  { src: cube, x: 420, y: 196, width: 122, depth: 30 },
];

const FloatingObject = ({
  object,
  index,
  pointerX,
  pointerY,
}: {
  object: HeroObject;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) => {
  const x = useTransform(pointerX, (v) => v * object.depth);
  const y = useTransform(pointerY, (v) => v * object.depth);

  return (
    <motion.div
      className={cn("hero-object", object.top && "hero-object-top")}
      style={
        {
          "--x": `${object.x}px`,
          "--y": `${object.y}px`,
          "--w": `${object.width}px`,
          x,
          y,
        } as React.ComponentProps<typeof motion.div>["style"]
      }
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 18,
        delay: 0.8 + index * 0.1,
      }}
    >
      <img src={object.src} alt="" className="block w-full" draggable={false} />
    </motion.div>
  );
};

/** Large screens: objects around the card and text */
export const HeroObjects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // Cursor position across the hero, -1 to 1
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 60, damping: 18 });
  const pointerY = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section || reduceMotion) return;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    section.addEventListener("pointermove", onMove, { passive: true });
    return () => section.removeEventListener("pointermove", onMove);
  }, [reduceMotion, rawX, rawY]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 hidden overflow-hidden pointer-events-none xl:block"
    >
      {OBJECTS.map((object, i) => (
        <FloatingObject
          key={object.src}
          object={object}
          index={i}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      ))}
    </div>
  );
};

/** Smaller screens: the same objects as a row under the buttons */
export const HeroObjectStrip = () => (
  <div
    aria-hidden="true"
    className="mt-6 flex items-end justify-center gap-3 md:justify-start xl:hidden"
  >
    {[timer, trackpad, robot, cube].map((src) => (
      <img
        key={src}
        src={src}
        alt=""
        className="h-12 w-auto sm:h-16 md:h-12 lg:h-16"
        draggable={false}
      />
    ))}
  </div>
);
