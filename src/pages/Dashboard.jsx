import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { SERVICES } from '../data'

const stats = [['الطلبات', '12'], ['قيد التنفيذ', '3'], ['الأرباح', '1,450 ج.م']]
const orders = [[SERVICES[1], 'قيد التنفيذ'], [SERVICES[3], 'مكتمل'], [SERVICES[2], 'جديد']]

export default function Dashboard() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-extrabold mb-4">لوحتي</h1>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {stats.map(([label, value]) => (
          <div key={label} className="card p-4 text-center">
            <div className="text-2xl font-extrabold text-violet-700">{value}</div>
            <div className="text-sm text-slate-500">{label}</div>
          </div>
        ))}
      </div>
      <h2 className="font-bold mb-2">آخر الطلبات</h2>
      <div className="space-y-2">
        {orders.map(([s, status]) => {
          const Icon = s.icon
          return (
            <div key={s.id} className="card p-3 flex items-center gap-3">
              <Icon className="text-violet-700" size={24} />
              <b className="flex-1">{s.title}</b>
              <span className="text-xs bg-violet-100 text-violet-700 rounded-full px-3 py-1">{status}</span>
            </div>
          )
        })}
      </div>
      <Link to="/services" className="btn-primary mt-5"><Plus size={16} />تصفح خدمات جديدة</Link>
    </div>
  )
}
