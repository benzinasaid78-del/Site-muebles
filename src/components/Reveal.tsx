"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Aparición suave al hacer scroll (sube unos píxeles y se funde).
 * - Dentro de una lista (<li>) calcula solo un pequeño retardo según su posición, para que
 *   las tarjetas de una misma fila entren una tras otra.
 * - Se desactiva con "reducir movimiento". Sin JavaScript el contenido se ve igualmente (ver layout).
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    const li = ref.current?.closest("li");
    const parent = li?.parentElement;
    if (li && parent) {
      const index = Array.prototype.indexOf.call(parent.children, li) as number;
      setAuto((index % 4) * 0.08);
    }
  }, []);

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: delay + auto, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
