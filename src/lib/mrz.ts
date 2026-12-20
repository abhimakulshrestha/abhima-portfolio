// Builds 44-char machine-readable lines like those printed on passport and visa pages.

const LEN = 44;
const clean = (s: string) => s.toUpperCase().replace(/[^A-Z0-9<]/g, "<");
const pad = (s: string) => clean(s).padEnd(LEN, "<").slice(0, LEN);

export function passportMrz(surname: string, given: string, passportNo: string) {
  return [pad(`P<IND${surname}<<${given}`), pad(`${passportNo}<IND<DEVELOPER<GENAI<ML<RAG`)] as const;
}

export function visaMrz(company: string, city: string, from: string) {
  return [pad(`V<IND${company}<<${city}`), pad(`WORK<<${from}<<MULTIPLE<ENTRY`)] as const;
}
