'use client';

import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

interface AnimatedCounterProps {
  target: number | string;
  className?: string;
  duration?: number;
}

function parseTarget(target: number | string) {
  const targetString = typeof target === "number" ? String(target) : target.trim();
  const match = /^(-?\d+(?:\.\d+)?)(.*)$/u.exec(targetString);

  if (!match) {
    return {
      value: 0,
      suffix: targetString,
      decimals: 0,
    };
  }

  const [, numericPart, suffix] = match;
  const value = Number(numericPart);
  const decimals = numericPart.includes(".") ? numericPart.split(".")[1].length : 0;

  return {
    value,
    suffix,
    decimals,
  };
}

function formatValue(value: number, decimals: number) {
  const options: Intl.NumberFormatOptions = {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  };

  return new Intl.NumberFormat("en-US", options).format(value);
}

export function AnimatedCounter({ target, className, duration = 1.8 }: AnimatedCounterProps) {
  const { value, suffix, decimals } = useMemo(() => parseTarget(target), [target]);
  const motionValue = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(() => formatValue(0, decimals));

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });

    const unsubscribe = motionValue.on("change", (latest) => {
      setDisplayValue(formatValue(latest, decimals));
    });

    return () => {
      unsubscribe();
      controls.stop();
    };
  }, [decimals, duration, motionValue, value]);

  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      {displayValue}
      {suffix}
    </motion.span>
  );
}

export default AnimatedCounter;
