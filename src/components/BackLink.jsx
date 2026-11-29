import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

// Visible "back" button shown at the top of article and detail pages
export default function BackLink({ to = '/blog', label = 'Back to blog' }) {
  return (
    <Link
      to={to}
      className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
    >
      <ArrowLeft size={16} />
      {label}
    </Link>
  )
}
