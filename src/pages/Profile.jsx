import { Link } from 'react-router-dom'
import { UserRound, UserPlus, Calendar, MapPin, Circle } from 'lucide-react'
import Stars from '../components/Stars'
import { SERVICES } from '../data'

export default function Profile() {
  const list = [SERVICES[0], SERVICES[5], SERVICES[4]]
  return (
    <div className="grid md:grid-cols-3 gap-6 py-8">
      <aside className="card p-6 text-center h-fit">
        <UserRound size={72} className="mx-auto text-violet-700" strokeWidth={1.3} />
        <h2 className="text-xl font-extrabold">أحمد محمد</h2>
        <p className="text-slate-500">مطور ويب ومصمم واجهات</p>
        <p className="my-2 flex justify-center gap-2">(98 تقييم) <Stars rating="4.8" /></p>
        <button className="btn-primary w-full"><UserPlus size={18} />متابعة</button>
        <div className="text-start mt-4 space-y-2">
          <b>معلومات سريعة</b>
          <p className="flex items-center gap-2"><Calendar size={16} className="text-violet-700" />الخبرة: 3 سنوات</p>
          <p className="flex items-center gap-2"><MapPin size={16} className="text-violet-700" />الموقع: الإسكندرية</p>
          <p className="flex items-center gap-2"><Circle size={14} className="text-emerald-500" fill="currentColor" />متاح الآن</p>
        </div>
      </aside>
      <section className="md:col-span-2">
        <div className="flex gap-4 mb-4 font-semibold">
          <span className="border-b-2 border-violet-700 pb-1">الخدمات المقدمة</span>
          <span className="text-slate-500">التقييمات</span>
          <span className="text-slate-500">معلومات عني</span>
        </div>
        <div className="space-y-3">
          {list.map((s) => {
            const Icon = s.icon
            return (
              <Link key={s.id} to={`/services/${s.id}`} className="card p-3 flex items-center gap-3">
                <span className="bg-violet-100 text-violet-700 rounded-xl p-3"><Icon size={26} /></span>
                <div className="flex-1"><b>{s.title}</b><div className="text-sm text-slate-500">{s.category}</div></div>
                <b>{s.price} ج.م</b>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
