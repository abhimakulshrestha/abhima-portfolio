// Maps an ink name to its Tailwind text/border classes.
export const ink = {
  red: "text-stamp-red border-stamp-red",
  blue: "text-stamp-blue border-stamp-blue",
  green: "text-stamp-green border-stamp-green",
  violet: "text-stamp-violet border-stamp-violet",
} as const;

export type Ink = keyof typeof ink;
