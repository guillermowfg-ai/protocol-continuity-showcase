type DemoNoticeProps = {
  compact?: boolean
}

export function DemoNotice({ compact = false }: DemoNoticeProps) {
  return (
    <aside className={compact ? 'notice notice-compact' : 'notice'} aria-label="Demo notice">
      <strong>Demonstration with synthetic data. Not medical advice.</strong>
      {!compact && (
        <span>
          This core journey runs deterministically with synthetic data and no real user data.
          Optional bounded GPT-5.6 synthesis is available at Destination when the server-side API
          is configured.
        </span>
      )}
    </aside>
  )
}
