const styles = {
  done: 'border-[#555] text-hi',
  published: 'border-[#555] text-hi',
  in_progress: 'border-[#444] text-text',
  idea: 'border-[#333] text-text-dim',
  pending: 'border-[#222] text-text-dim',
  review: 'border-[#444] text-text',
  failed: 'border-[#333] text-text-dim line-through',
  skipped: 'border-[#222] text-text-dim',
}

const labels = {
  done: 'OK',
  published: 'PUB',
  in_progress: 'RUN',
  idea: 'IDEA',
  pending: 'PND',
  review: 'REV',
  failed: 'ERR',
  skipped: 'SKP',
}

export default function StatusBadge({ status, label }) {
  const cls = styles[status] || styles.pending
  const text = label || `[${labels[status] || status.substring(0, 3).toUpperCase()}]`
  return (
    <span className={`inline-flex items-center px-1 py-0 border text-[9px] tracking-[1px] uppercase ${cls}`}>
      {text}
    </span>
  )
}
