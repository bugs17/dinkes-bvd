"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

const tags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section,
  aside: motion.aside,
  footer: motion.footer,
}

export function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  ...rest
}) {
  const reduceMotion = useReducedMotion()
  const Tag = tags[as] ?? motion.div

  if (reduceMotion) {
    const StaticTag = as
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    )
  }

  return (
    <Tag
      className={cn(className)}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.75,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
