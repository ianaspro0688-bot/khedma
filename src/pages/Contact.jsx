import { useState } from 'react'
import { MessageSquare, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Field from '../components/Field'

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <div>
      <PageHeader icon={MessageSquare} title="تواصل معنا" subtitle="نسعد بأسئلتك واقتراحاتك" />
      <form className="card max-w-lg mx-auto p-6" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
        <Field label="الاسم" placeholder="اسمك" />
        <Field label="البريد الإلكتروني" type="email" placeholder="you@mail.com" />
        <label className="block text-sm font-semibold mb-3">الرسالة<textarea rows="4" className="input" /></label>
        <button className="btn-primary w-full"><Send size={16} />إرسال الرسالة</button>
        {sent && <p className="text-emerald-700 mt-2">وصلتنا رسالتك وسنرد عليك قريباً.</p>}
      </form>
    </div>
  )
}
