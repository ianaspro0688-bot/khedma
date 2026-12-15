import { Link } from 'react-router-dom'
import Stars from './Stars'

export default function ServiceCard({ service: s }) {
  const Icon = s.icon
  return (
    <Link to={`/services/${s.id}`} className="card overflow-hidden block hover:-translate-y-1 transition">
      <div className="h-32 bg-gradient-to-br from-violet-200 to-violet-400 flex items-center justify-center relative text-violet-900">
        <Icon size={52} strokeWidth={1.5} />
        <span className="absolute top-2 right-2 bg-violet-700 text-white text-xs rounded-full px-3 py-1">{s.category}</span>
      </div>
      <div className="p-4">
        <h3 className="font-bold">{s.title}</h3>
        <p className="text-sm text-slate-500 line-clamp-1">{s.desc}</p>
        <div className="flex justify-between mt-3 font-bold"><span>{s.price} ج.م</span><Stars rating={s.rating} /></div>
      </div>
    </Link>
  )
}
