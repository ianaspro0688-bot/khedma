import { useState } from 'react'
import { SearchCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SearchBar from '../components/SearchBar'
import ServiceCard from '../components/ServiceCard'
import { SERVICES } from '../data'

export default function Services() {
  const [cat, setCat] = useState('الكل')
  const [sort, setSort] = useState('new')
  let list = SERVICES.filter((s) => cat === 'الكل' || s.category === cat)
  if (sort === 'price') list = [...list].sort((a, b) => a.price - b.price)

  return (
    <div>
      <PageHeader icon={SearchCheck} title="استكشاف الخدمات" subtitle="اكتشف أفضل الخدمات المقدمة من طلاب الجامعة" />
      <SearchBar />
      <div className="flex gap-3 my-6 flex-wrap">
        <select className="card px-4 py-2" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="التصنيف">
          {['الكل', 'برمجة', 'تصميم', 'تدريس', 'طباعة'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="card px-4 py-2" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="الترتيب">
          <option value="new">الأحدث أولاً</option>
          <option value="price">الأقل سعراً</option>
        </select>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((s) => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  )
}
