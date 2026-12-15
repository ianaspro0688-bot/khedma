import { Code2, Palette, BookOpen, Printer, Settings, MoreHorizontal, Smartphone, Rocket, LayoutTemplate } from 'lucide-react'

export const SERVICES = [
  { id: 1, title: 'برمجة موقع ويب احترافي', category: 'برمجة', price: 250, rating: 4.9, icon: Code2, desc: 'تطوير موقع ويب احترافي باستخدام أحدث التقنيات مثل React وTailwind CSS مع تصميم عصري ومتجاوب.' },
  { id: 2, title: 'تصميم بوسترات ولقطات', category: 'تصميم', price: 150, rating: 4.7, icon: Palette, desc: 'تصميمات احترافية ومبتكرة للبوسترات وإعلانات السوشيال ميديا.' },
  { id: 3, title: 'شرح مادة الرياضيات', category: 'تدريس', price: 100, rating: 4.9, icon: BookOpen, desc: 'شرح مبسط ومراجعة شاملة لجميع المستويات.' },
  { id: 4, title: 'طباعة مستندات وأبحاث', category: 'طباعة', price: 50, rating: 4.8, icon: Printer, desc: 'طباعة عالية الجودة وبسعر مناسب لجميع المستندات.' },
  { id: 5, title: 'تصميم واجهات المستخدم', category: 'تصميم', price: 200, rating: 4.8, icon: LayoutTemplate, desc: 'تصميم UI/UX لتطبيقات ومواقع مع ملفات Figma جاهزة.' },
  { id: 6, title: 'تطوير تطبيقات الويب', category: 'برمجة', price: 400, rating: 4.9, icon: Rocket, desc: 'تطوير تطبيقات ويب كاملة من الفكرة حتى الإطلاق.' },
]

export const CATEGORIES = [
  { name: 'التدريس', icon: BookOpen, count: 12 },
  { name: 'التصميم الجرافيكي', icon: Palette, count: 15 },
  { name: 'البرمجة وتطوير المواقع', icon: Code2, count: 18 },
  { name: 'الطباعة', icon: Printer, count: 10 },
  { name: 'الخدمات العامة', icon: Settings, count: 14 },
  { name: 'أخرى', icon: MoreHorizontal, count: 8 },
]
