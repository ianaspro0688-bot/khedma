import { Link } from 'react-router-dom'
import { FolderOpen } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { CATEGORIES } from '../data'

export default function Categories() {
  return (
    <div>
      <PageHeader icon={FolderOpen} title="التصنيفات" subtitle="اختر التصنيف الذي تبحث عنه" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CATEGORIES.map(({ name, icon: Icon, count }) => (
          <Link key={name} to="/services" className="card p-6 text-center hover:-translate-y-1 transition">
            <Icon className="mx-auto text-violet-700" size={38} strokeWidth={1.5} />
            <div className="font-bold mt-2">{name}</div>
            <div className="text-sm text-slate-500">({count} خدمة)</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
