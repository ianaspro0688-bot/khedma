import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Field from '../components/Field'

export default function Register() {
  const navigate = useNavigate()
  const [done, setDone] = useState(false)
  const submit = (e) => { e.preventDefault(); setDone(true); setTimeout(() => navigate('/dashboard'), 700) }
  return (
    <form onSubmit={submit} className="card max-w-md mx-auto p-6 my-10">
      <h1 className="text-2xl font-extrabold mb-4">إنشاء حساب</h1>
      <Field label="الاسم الكامل" placeholder="أحمد محمد" />
      <Field label="البريد الجامعي" type="email" placeholder="name@univ.edu.eg" />
      <Field label="كلمة المرور" type="password" placeholder="••••••••" />
      <Field label="الجامعة" placeholder="جامعة الإسكندرية" />
      <button className="btn-primary w-full">إنشاء الحساب</button>
      {done && <p className="text-emerald-700 mt-2">تم إنشاء حسابك، جاري تحويلك...</p>}
      <p className="text-sm mt-4 text-center">عندك حساب؟ <Link to="/login" className="text-violet-700 font-bold">سجل دخولك</Link></p>
    </form>
  )
}
