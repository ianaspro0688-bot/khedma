import { Star } from 'lucide-react'
export default function Stars({ rating }) {
  return <span className="inline-flex items-center gap-1 text-amber-500 font-semibold"><Star size={16} fill="currentColor" />{rating}</span>
}
