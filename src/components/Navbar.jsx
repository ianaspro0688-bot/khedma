import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GraduationCap, Home, LayoutGrid, Tag, Info, Mail, User, Plus, Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'الرئيسية', icon: Home },
  { to: '/services', label: 'الخدمات', icon: LayoutGrid },
  { to: '/categories', label: 'التصنيفات', icon: Tag },
  { to: '/about', label: 'عن المنصة', icon: Info },
  { to: '/contact', label: 'تواصل معنا', icon: Mail },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const linkCls = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${isActive ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-violet-50'}`

  return (
    <header className="sticky top-0 z-20 px-3 pt-3">
      <nav className="card px-4 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-violet-700 text-xl">
          <GraduationCap size={28} /> خدمة
        </Link>
        <div className="hidden md:flex gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end className={linkCls}><Icon size={16} />{label}</NavLink>
          ))}
        </div>
        <div className="hidden md:flex gap-2">
          <Link to="/login" className="btn-outline"><User size={16} />تسجيل الدخول</Link>
          <Link to="/register" className="btn-primary"><Plus size={16} />إنشاء حساب</Link>
        </div>
        <button className="md:hidden" aria-label="القائمة" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="card mt-2 p-3 flex flex-col md:hidden" onClick={() => setOpen(false)}>
          {[...links, { to: '/login', label: 'تسجيل الدخول', icon: User }, { to: '/register', label: 'إنشاء حساب', icon: Plus }, { to: '/dashboard', label: 'لوحتي', icon: LayoutGrid }].map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end className={linkCls}><Icon size={16} />{label}</NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
