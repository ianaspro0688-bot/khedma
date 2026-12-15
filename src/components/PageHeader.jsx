export default function PageHeader({ icon: Icon, title, subtitle }) {
  return (
    <section className="text-center py-10">
      <div className="inline-flex p-4 rounded-3xl bg-violet-100 text-violet-700 mb-3"><Icon size={40} strokeWidth={1.5} /></div>
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="text-slate-600 mt-2">{subtitle}</p>
    </section>
  )
}
