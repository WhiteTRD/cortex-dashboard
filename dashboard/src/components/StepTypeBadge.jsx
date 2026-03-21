const styles = {
  ai: 'border-tag-ai text-tag-ai-text',
  manual: 'border-tag-manual text-tag-manual-text',
  review: 'border-tag-review text-tag-review-text',
}

export default function StepTypeBadge({ type }) {
  const cls = styles[type] || 'border-border text-text-dim'
  return (
    <span className={`inline-flex items-center px-1 py-0 border text-[9px] tracking-[1px] uppercase ${cls}`}>
      {type}
    </span>
  )
}
