const fa = "۰۱۲۳۴۵۶۷۸۹"
const ar = "٠١٢٣٤٥٦٧٨٩"

/** Maps digits one for one, removing only common formatting and bidi marks. */
export function cleanPhoneInput(value: string) {
  return value
    .replace(/[۰-۹٠-٩]/gu, (digit) => String(Math.max(fa.indexOf(digit), ar.indexOf(digit))))
    .replace(/[\s\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069()\-‐‑–]/gu, "")
}

/** Map native selection coordinates from the raw DOM value to the normalized value. */
export function normalizePhoneEdit(value: string, start: number, end = start) {
  return {
    value: cleanPhoneInput(value),
    start: cleanPhoneInput(value.slice(0, start)).length,
    end: cleanPhoneInput(value.slice(0, end)).length,
  }
}

/** Format-only validation; does not check whether a number is assigned or reachable. */
export function iranianMobileE164(input: string): string | null {
  const match = /^(?:0|\+98|0098)?(9[0-9]{9})$/u.exec(cleanPhoneInput(input))
  return match ? "+98" + match[1] : null
}