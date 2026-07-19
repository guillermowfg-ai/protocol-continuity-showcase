type DemoNoticeProps = {
  compact?: boolean
}

export function DemoNotice({ compact = false }: DemoNoticeProps) {
  return (
    <aside className={compact ? 'notice notice-compact' : 'notice'} aria-label="Demo notice">
      <strong>Demonstration with synthetic data. Not medical advice.</strong>
      {!compact && (
        <span>
          This checkpoint uses deterministic local logic, no remote services, no real user data,
          and no GPT-5.6 runtime claim.
        </span>
      )}
    </aside>
  )
}
