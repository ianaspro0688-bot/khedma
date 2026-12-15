import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Heart, ShoppingCart, UserRound, ChevronLeft, Star } from 'lucide-react'
import Stars from '../components/Stars'
import { SERVICES } from '../data'

export default function ServiceDetails() {
  const { id } = useParams()
  const s = SERVICES.find((x) => x.id === Number(id)) ?? SERVICES[0]
  const Icon = s.icon
  const [fav, setFav] = useState(false)
  const [ordered, setOrdered] = useState(false)

  return (
    <div className="py-6">
      <p className="text-sm text-slate-500 mb-4 flex items-center gap-1 flex-wrap">
        <Link to="/">الرئيسية</Link><ChevronLeft size={14} />
        <Link to="/services">{s.category}</Link><ChevronLeft size={14} />{s.title}
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="h-64 rounded-2xl bg-gradient-to-br from-violet-300 to-violet-600 flex items-center justify-center text-white">
            <Icon size={96} strokeWidth={1.2} />
          </div>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-16 rounded-xl bg-violet-200" />)}
          </div>
        </div>
        <div>
          <span className="inline-flex items-center gap-1 bg-violet-700 text-white text-xs rounded-full px-3 py-1"><Star size={12} fill="currentColor" />مميز</span>
          <h1 className="text-3xl font-extrabold mt-2">{s.title}</h1>
          <div className="my-2 flex items-center gap-3">
            <span className="font-bold text-2xl">{s.price} ج.م</span>
            <Stars rating={s.rating} /><span className="text-slate-500 text-sm">(120 تقييم)</span>
          </div>
          <p className="text-slate-600">{s.desc}</p>
          <ul className="my-4 space-y-2">
            {['تصميم متجاوب مع جميع الأجهزة', 'دعم فني بعد التسليم', 'تسليم في الوقت المحدد'].map((x) => (
              <li key={x} className="flex items-center gap-2"><Check size={18} className="text-emerald-600" />{x}</li>
            ))}
          </ul>
          <div className="card p-3 flex items-center gap-3">
            <UserRound size={36} className="text-violet-700" />
            <div className="flex-1"><b>مقدم الخدمة: أحمد محمد</b><div className="text-sm"><Stars rating="4.8" /> (98 تقييم)</div></div>
            <Link to="/profile" className="btn-outline text-sm">عرض البروفايل</Link>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="btn-primary flex-1" onClick={() => setOrdered(true)}><ShoppingCart size={18} />اطلب الخدمة</button>
            <button className="btn-outline" aria-label="مفضلة" onClick={() => setFav(!fav)}>
              <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
            </button>
          </div>
          {ordered && <p className="mt-3 text-emerald-700 font-semibold">تم إرسال طلبك. سيتواصل معك أحمد قريباً.</p>}
        </div>
      </div>
    </div>
  )
}
