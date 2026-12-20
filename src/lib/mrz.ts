// Builds the two 44-char machine-readable lines found at the bottom of a passport data page.

const pad = (s: string, len: number) => s.toUpperCase().replace(/[^A-Z0-9<]/g, "<").padEnd(len, "<").slice(0, len);

export function mrzLines(surname: string, given: string, passportNo: string) {
  const line1 = pad(`P<IND${surname}<<${given}`, 44);
  const line2 = pad(`${passportNo}<IND<DEVELOPER<GENAI<ML<RAG`, 44);
  return [line1, line2] as const;
}
