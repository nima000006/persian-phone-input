import { StrictMode, useState } from "react"
import { createRoot } from "react-dom/client"
import { PhoneInput } from "./PhoneInput"
import "./style.css"

const examples = [
  { title: "اعداد فارسی", text: "۰۹۱۲ ۳۴۵ ۶۷۸۹" },
  { title: "اعداد عربی", text: "+٩٨ ٩١٢-٣٤٥-٦٧٨٩" },
  { title: "با پیش‌شماره", text: "0098 (912) 345 6789" },
]

function Demo() {
  const [phone, setPhone] = useState<string | null>(null)
  const [notice, setNotice] = useState("")
  async function copy(value: string, message: string) {
    try { await navigator.clipboard.writeText(value); setNotice(message) }
    catch { setNotice("مرورگر اجازهٔ کپی نداد؛ متن را انتخاب کنید و دستی کپی کنید.") }
  }
  return <main className="page">
    <header className="masthead">
      <div className="symbol" aria-hidden="true">✦</div>
      <div><p className="overline" dir="ltr">FORM COMPONENT / 01</p><p className="product">ورودی موبایل فارسی</p></div>
      <span className="badge"><span /> دموی React</span>
    </header>
    <section className="intro" aria-labelledby="page-title">
      <p className="eyebrow">ساخته‌شده برای فرم‌های فارسی</p>
      <h1 id="page-title">شماره را هرطور راحتی <em>بنویس.</em></h1>
      <p>با اعداد فارسی، عربی یا لاتین. فرم ورودی را در لحظه مرتب می‌کند و شمارهٔ معتبر را با پیش‌شمارهٔ ایران تحویل می‌دهد.</p>
    </section>
    <div className="layout">
      <section className="card">
        <p className="eyebrow">۰۱ / ورودی</p>
        <h2>خودت امتحان کن</h2>
        <PhoneInput onPhoneChange={(value) => { setPhone(value); setNotice("") }} />
        <p className="privacy"><span aria-hidden="true">◈</span> بدون سرور، ذخیرهٔ شماره یا ارسال پیامک</p>
      </section>
      <section className="card output-card">
        <p className="eyebrow">۰۲ / خروجی</p>
        <h2>آمادهٔ ارسال به API</h2>
        <div className="code" dir="ltr" aria-live="polite"><span>E.164</span><code>{phone ?? "—"}</code></div>
        <button className="copy" disabled={!phone} onClick={() => { if (phone) void copy(phone, "خروجی کپی شد.") }}>کپی خروجی</button>
      </section>
    </div>
    <section className="samples">
      <div><h2>چند نمونهٔ آزمایشی</h2><p>نمونه را کپی کن و در ورودی بچسبان.</p></div>
      <div className="sample-list">
        {examples.map(({title,text}) => <button key={title} onClick={() => { void copy(text, "نمونه کپی شد؛ آن را در ورودی بچسبان.") }}><span>{title}</span> <code dir="ltr">{text}</code></button>)}
      </div>
    </section>
    <p className="notice" role="status">{notice}</p>
  </main>
}

createRoot(document.getElementById("root")!).render(<StrictMode><Demo /></StrictMode>)
