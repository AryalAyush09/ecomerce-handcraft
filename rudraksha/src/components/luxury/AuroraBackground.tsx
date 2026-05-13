"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface AuroraBackgroundProps {
  children?: React.ReactNode;
  showRadialGradient?: boolean;
  className?: string;
}

export const AuroraBackground = ({
  children,
  showRadialGradient = true,
  className = "",
}: AuroraBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="absolute inset-0 transform-gpu overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            background: `
              linear-gradient(135deg, 
                hsl(var(--background)) 0%, 
                hsl(220 80% 95% / 40%) 25%, 
                hsl(260 80% 90% / 30%) 50%, 
                hsl(var(--background)) 75%, 
                hsl(var(--background)) 100%
              )
            `,
          }}
          className="absolute inset-0"
        />
        {showRadialGradient && (
          <>
            <motion.div
              style={{
                background: `
                  radial-gradient(600px circle at 70% 20%, 
                    hsl(210 70% 70% / 0.08), 
                    transparent 80%
                  )
                `,
                y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]),
              }}
              className="absolute -top-1/2 left-1/2 -translate-x-1/2 transform-gpu"
            />
            <motion.div
              style={{
                background: `
                  radial-gradient(600px circle at 30% 80%, 
                    hsl(260 70% 70% / 0.06), 
                    transparent 80%
                  )
                `,
                y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]),
              }}
              className="absolute -bottom-1/2 right-1/2 translate-x-1/2 transform-gpu"
            />
          </>
        )}
      </motion.div>
      {children}
    </div>
  );
};

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  squares?: number;
  className?: string;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  squares = 30,
  className,
}: AnimatedGridPatternProps) {
  const generateSquares = () => {
    const result: Array<[number, number]> = [];
    for (let i = 0; i < squares; i++) {
      result.push([
        Math.floor((Math.random() * 200) / width),
        Math.floor((Math.random() * 200) / height),
      ]);
    }
    return result;
  };

  const [squares1, squares2, squares3] = [
    generateSquares(),
    generateSquares(),
    generateSquares(),
  ];

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {[squares1, squares2, squares3].map((s, idx) => (
        <AnimatedPatternSquares
          key={idx}
          squares={s}
          width={width}
          height={height}
          x={x}
          y={y}
          delay={idx * 0.5}
        />
      ))}
    </div>
  );
}

function AnimatedPatternSquares({
  squares,
  width,
  height,
  x,
  y,
  delay,
}: {
  squares: Array<[number, number]>;
  width: number;
  height: number;
  x: number;
  y: number;
  delay: number;
}) {
  return (
    <svg
      width="100%"
      height="100%"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`grid-${delay}`}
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
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#grid-${delay})`} opacity={0.1} />
      {squares.map(([x, y], i) => (
        <motion.rect
          key={i}
          width={width - 1}
          height={height - 1}
          x={x * width + 1}
          y={y * height + 1}
          fill="currentColor"
          stroke="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{
            duration: 2 + delay,
            delay: i * 0.02,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            color: "rgba(198, 167, 105, 0.12)",
          }}
        />
      ))}
    </svg>
  );
}