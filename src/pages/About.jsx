import { GraduationCap, Users, ShieldCheck, Zap } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const points = [
  { icon: Users, title: 'من طلاب لطلاب', text: 'كل مقدم خدمة هو زميل لك في الجامعة.' },
  { icon: ShieldCheck, title: 'أمان وثقة', text: 'تقييمات حقيقية وملفات شخصية موثقة.' },
  { icon: Zap, title: 'سرعة', text: 'اطلب خدمتك وتواصل مع المقدم في دقائق.' },
]

export default function About() {
  return (
    <div>
      <PageHeader icon={GraduationCap} title="عن منصة خدمة" subtitle="منصة تجمع طلاب الجامعة لتبادل الخدمات بسهولة وأمان" />
      <div className="grid md:grid-cols-3 gap-4">
        {points.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-6 text-center">
            <Icon className="mx-auto text-violet-700" size={36} strokeWidth={1.5} />
            <h3 className="font-bold my-2">{title}</h3>
            <p className="text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
