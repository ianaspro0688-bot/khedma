export default function Field({ label, type = 'text', placeholder }) {
  return (
    <label className="block mb-3 text-sm font-semibold">
      {label}
      <input type={type} placeholder={placeholder} className="input" />
    </label>
  )
}
