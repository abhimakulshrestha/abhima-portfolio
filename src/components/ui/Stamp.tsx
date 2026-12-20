import type { CSSProperties, ReactNode } from "react";
import type { Ink } from "@/data/profile";

export const inkText: Record<Ink, string> = {
  coral: "text-coral",
  cover: "text-cover",
  green: "text-green",
  violet: "text-violet",
};

const shapes = {
  rect: "rounded-[1cqw] border-[0.7cqw] outline-[0.4cqw] outline-offset-[1cqw] outline-current",
  oval: "rounded-[50%] border-[0.7cqw] px-[8cqw]",
  circle: "aspect-square rounded-full border-[0.7cqw] px-[6cqw]",
  ticket: "rounded-[4cqw] border-[0.6cqw] border-dashed",
} as const;

type Props = {
  ink: Ink;
  shape?: keyof typeof shapes;
  rotate?: number;
  index?: number;
  className?: string;
  children: ReactNode;
};

// Rubber-stamp impression that thuds onto the page the first time it is seen.
export default function Stamp({ ink, shape = "rect", rotate = -6, index = 0, className = "", children }: Props) {
  return (
    <div
      className={`stamp-in flex flex-col items-center justify-center p-[2.5cqw] text-center mix-blend-multiply ${shapes[shape]} ${inkText[ink]} ${className}`}
      style={{ "--i": index, rotate: `${rotate}deg` } as CSSProperties}
    >
      {children}
    </div>
  );
}
