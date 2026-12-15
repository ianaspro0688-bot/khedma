import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Field from '../components/Field'

export default function Login() {
  const navigate = useNavigate()
  const [done, setDone] = useState(false)
  const submit = (e) => { e.preventDefault(); setDone(true); setTimeout(() => navigate('/dashboard'), 700) }
  return (
    <form onSubmit={submit} className="card max-w-md mx-auto p-6 my-10">
      <h1 className="text-2xl font-extrabold mb-4">تسجيل الدخول</h1>
      <Field label="البريد الجامعي" type="email" placeholder="name@univ.edu.eg" />
      <Field label="كلمة المرور" type="password" placeholder="••••••••" />
      <button className="btn-primary w-full">دخول</button>
      {done && <p className="text-emerald-700 mt-2">تم بنجاح، جاري تحويلك للوحة التحكم...</p>}
      <p className="text-sm mt-4 text-center">ليس لديك حساب؟ <Link to="/register" className="text-violet-700 font-bold">أنشئ حساباً</Link></p>
    </form>
  )
}
