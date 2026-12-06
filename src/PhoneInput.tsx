import { useId, useLayoutEffect, useRef, useState } from "react"
import type { ChangeEvent, CompositionEvent } from "react"
import { iranianMobileE164, normalizePhoneEdit } from "./phone"

interface PhoneInputProps {
  onPhoneChange: (value: string | null) => void
}

export function PhoneInput({ onPhoneChange }: PhoneInputProps) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const composing = useRef(false)
  const [edit, setEdit] = useState<{ value: string; start: number | null; end: number | null; direction?: "forward" | "backward" | "none" }>({ value: "", start: null, end: null })
  const [blurred, setBlurred] = useState(false)
  const valid = iranianMobileE164(edit.value)
  const invalid = blurred && Boolean(edit.value) && !valid

  useLayoutEffect(() => {
    const input = ref.current
    if (edit.start !== null && edit.end !== null && input === document.activeElement) {
      input?.setSelectionRange(edit.start, edit.end, edit.direction)
    }
  }, [edit])

  function update(input: HTMLInputElement) {
    const raw = input.value
    const start = input.selectionStart ?? raw.length
    const end = input.selectionEnd ?? start
    const next = normalizePhoneEdit(raw, start, end)
    setEdit({ ...next, direction: input.selectionDirection ?? undefined })
    onPhoneChange(iranianMobileE164(next.value))
  }

  return <div className="phone-field">
    <label htmlFor={id}>شمارهٔ موبایل ایران</label>
    <div className="phone-shell" dir="ltr">
      <span className="region" aria-hidden="true">IR</span>
      <input id={id} ref={ref} dir="ltr" type="tel" inputMode="tel" autoComplete="tel"
        placeholder="09·· ··· ····" aria-describedby={id + "-hint"}
        aria-invalid={invalid || undefined} value={edit.value}
        onBlur={() => setBlurred(true)}
        onCompositionStart={() => { composing.current = true }}
        onCompositionEnd={(event: CompositionEvent<HTMLInputElement>) => { composing.current = false; update(event.currentTarget) }}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          if (composing.current) {
            setEdit({ value: event.currentTarget.value, start: null, end: null })
            onPhoneChange(null)
          } else update(event.currentTarget)
        }}
      />
    </div>
    <p className={invalid ? "hint error" : "hint"} id={id + "-hint"} aria-live="polite">
      {invalid ? "شماره باید یک موبایل ایران با ۱۰ رقم بعد از پیش‌شمارهٔ کشور باشد." : "اعداد فارسی، عربی و لاتین پذیرفته می‌شوند."}
    </p>
  </div>
}