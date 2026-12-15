import { Link } from 'react-router-dom'
import { Star, ArrowLeft, GraduationCap } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import ServiceCard from '../components/ServiceCard'
import { SERVICES, CATEGORIES } from '../data'

export default function Home() {
  return (
    <div>
      <section className="grid md:grid-cols-2 gap-6 items-center py-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="text-violet-700">خدمة</span> .. منصة خدمات الطلاب<br />كل ما تحتاجه في مكان واحد
          </h1>
          <p className="text-slate-600 my-4">ابحث عن أفضل الخدمات من زملائك، واحصل على ما تحتاجه بسهولة وأمان</p>
          <SearchBar />
        </div>
        <div className="hidden md:flex justify-center">
          <div className="w-72 h-72 rounded-[40%_60%_55%_45%] bg-violet-700 flex items-center justify-center text-white">
            <GraduationCap size={140} strokeWidth={1.2} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {CATEGORIES.slice(0, 5).map(({ name, icon: Icon }) => (
          <Link key={name} to="/services" className="card p-4 flex items-center gap-3 font-semibold">
            <Icon className="text-violet-700" size={22} />{name}
          </Link>
        ))}
      </div>

      <div className="flex justify-between items-center mt-10 mb-4">
        <h2 className="text-2xl font-extrabold flex items-center gap-2"><Star className="text-violet-700" fill="currentColor" />أحدث الخدمات</h2>
        <Link to="/services" className="text-violet-700 font-semibold flex items-center gap-1">عرض جميع الخدمات <ArrowLeft size={16} /></Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES.slice(0, 4).map((s) => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  )
}
