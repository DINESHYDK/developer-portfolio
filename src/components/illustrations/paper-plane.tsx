import { motion } from "framer-motion";

type PlaneState = "idle" | "sending" | "sent";

const PLANE = {
  idle: {
    x: 0,
    y: [0, -6, 0],
    rotate: 0,
    opacity: 1,
    transition: {
      y: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
      default: { duration: 0.6 },
    },
  },
  // Pulls back, like a hand about to throw
  sending: {
    x: -14,
    y: 10,
    rotate: -8,
    opacity: 1,
    transition: { duration: 0.4 },
  },
  sent: {
    x: 170,
    y: -210,
    rotate: -14,
    opacity: [1, 1, 0],
    transition: { duration: 0.9, ease: "easeIn" as const },
  },
};

/** Sits beside the contact form and takes off when a message is sent. */
const PaperPlane = ({ state }: { state: PlaneState }) => (
  <svg
    viewBox="0 0 170 300"
    aria-hidden="true"
    className="h-auto w-full overflow-visible"
  >
    <path
      d="M6,286 C74,290 132,262 118,218 C106,180 58,192 66,226 C76,264 140,220 112,128"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeDasharray="3 9"
      className="stroke-accent-primary/50"
    />
    <motion.g initial={false} animate={state} variants={PLANE}>
      <path d="M18,74 L156,12 L104,122 L82,92Z" className="fill-accent-primary" />
      <path d="M18,74 L156,12 L70,86Z" className="fill-white" />
      <path d="M70,86 L156,12 L82,92 L78,124Z" className="fill-accent-secondary" />
      <path d="M78,124 L82,92 L95,109Z" className="fill-bg-primary/50" />
    </motion.g>
  </svg>
);

export default PaperPlane;
