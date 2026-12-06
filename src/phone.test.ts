import { describe, expect, it } from "vitest"
import { cleanPhoneInput, iranianMobileE164, normalizePhoneEdit } from "./phone"

describe("Iranian mobile formatting", () => {
  it.each(["۰۹۱۲ ۳۴۵ ۶۷۸۹", "+٩٨ ٩١٢-٣٤٥-٦٧٨٩", "0098 (912) 345 6789", "9123456789", "\u200f0912 345 6789‎"])( "converts %s to E.164", (sample) => {
    expect(iranianMobileE164(sample)).toBe("+989123456789")
  })
  it.each(["02112345678", "+449123456789", "0912345678", "091234567890", "ABC09123456789", "09123+456789", "+9809123456789"])("rejects %s", (sample) => {
    expect(iranianMobileE164(sample)).toBeNull()
  })
  it("counts normalized characters separately on either side of a selection", () => {
    expect(normalizePhoneEdit("۰۹۱۲ ۳۴۵-۶۷۸۹", 5, 9)).toEqual({ value:"09123456789",start:4,end:7 })
    expect(cleanPhoneInput("۰9٣-۱")).toBe("0931")
  })
})
