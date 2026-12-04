"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Tag = "h1" | "h2" | "h3" | "p";

// Révélation mot par mot dans un masque : le mouvement répond au défilement, une seule fois.
export default function RevealText({
  text,
  as: Component = "h2",
  className,
}: {
  text: string;
  as?: Tag;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Component className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "115%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.85, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Component>
  );
}
