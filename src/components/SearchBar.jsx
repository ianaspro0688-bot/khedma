import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function SearchBar() {
  const navigate = useNavigate()
  return (
    <div className="card flex items-center p-2 max-w-2xl mx-auto">
      <Search className="mx-3 text-violet-700" size={20} />
      <input className="flex-1 outline-none bg-transparent" placeholder="ابحث عن خدمة..." aria-label="بحث" />
      <button className="btn-primary" onClick={() => navigate('/services')}>بحث</button>
    </div>
  )
}
