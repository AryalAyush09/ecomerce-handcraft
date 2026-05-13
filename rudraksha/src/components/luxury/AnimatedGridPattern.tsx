"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  squares?: Array<[number, number]>;
  strokeDasharray?: string;
  className?: string;
  [key: string]: any;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  squares,
  strokeDasharray = "0 12",
  className,
  ...props
}: AnimatedGridPatternProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();
  
  const numSquares = 60;
  const defaultSquares = useMemo(() => {
    const squares: Array<[number, number]> = [];
    for (let i = 0; i < numSquares; i++) {
      squares.push([
        Math.floor((Math.random() * 200) / width),
        Math.floor((Math.random() * 200) / height),
      ]);
    }
    return squares;
  }, [width, height]);

  const actualSquares = squares || defaultSquares;

  const opacityTransform = useTransform(scrollYProgress, [0, 1], [0.3, 0.05]);

  return (
    <motion.svg
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      {...props}
      style={{
        "--grid-width": width,
        "--grid-height": height,
        "--grid-opacity": opacityTransform,
      } as React.CSSProperties}
    >
      <defs>
        <pattern
          id="grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#grid-pattern)"
        style={{ color: "rgba(198, 167, 105, 0.05)" }}
      />
      {actualSquares.map(([x, y], index) => (
        <motion.rect
          key={`${x}-${y}-${index}`}
          width={width - 1}
          height={height - 1}
          x={x * width + 1}
          y={y * height + 1}
          fill="currentColor"
          stroke="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{
            duration: 2,
            delay: index * 0.03,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            color: "rgba(198, 167, 105, 0.15)",
          }}
        />
      ))}
    </motion.svg>
  );
}