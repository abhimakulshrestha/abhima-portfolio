"use client";

import { motion, useReducedMotion } from "motion/react";
import Page from "@/components/ui/Page";
import { ink } from "@/components/ui/ink";
import { stamps, type StampGroup } from "@/data/profile";

const shapeClass: Record<StampGroup["shape"], string> = {
  circle: "aspect-square rounded-full p-10",
  oval: "aspect-[4/3] rounded-[50%] px-10 py-8",
  rect: "rounded-sm p-6 outline-2 outline-offset-4 outline-current",
  ticket: "rounded-[2rem] border-dashed p-7",
};

const angles = [-7, 5, -3, 8, -5, 3];

export default function Stamps() {
  const reduce = useReducedMotion();

  return (
    <Page id="stamps" page={3} title="Entry stamps" intro="The tools I'm cleared to use, grouped by where they get used.">
      <ul className="grid grid-cols-1 place-items-center gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {stamps.map((s, i) => (
          <motion.li
            key={s.title}
            className={`flex w-full max-w-[300px] flex-col items-center justify-center border-[3px] text-center mix-blend-multiply ${shapeClass[s.shape]} ${ink[s.ink]}`}
            style={{ rotate: angles[i % angles.length] }}
            initial={reduce ? false : { scale: 1.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 0.88 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 520, damping: 22, delay: (i % 3) * 0.12 }}
            whileHover={{ rotate: 0, opacity: 1 }}
          >
            <h3 className="font-serif text-2xl leading-tight">{s.title}</h3>
            <span className="my-2 h-px w-3/4 bg-current opacity-60" aria-hidden />
            <p className="text-[0.85rem] leading-snug font-medium">{s.items.join(" / ")}</p>
          </motion.li>
        ))}
      </ul>
    </Page>
  );
}
