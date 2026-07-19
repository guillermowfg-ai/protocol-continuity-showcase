import type { KeyboardEvent } from 'react'

export type DemoStep = {
  id: string
  label: string
}

type DemoProgressProps = {
  steps: DemoStep[]
  currentIndex: number
  onSelectStep: (index: number) => void
}

export function DemoProgress({ steps, currentIndex, onSelectStep }: DemoProgressProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      onSelectStep(Math.min(currentIndex + 1, steps.length - 1))
    }

    if (event.key === 'ArrowLeft') {
      onSelectStep(Math.max(currentIndex - 1, 0))
    }
  }

  return (
    <nav className="progress" aria-label="Demo progress">
      <div
        className="progress-track"
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
      >
        {steps.map((step, index) => {
          const status =
            index === currentIndex ? 'Current' : index < currentIndex ? 'Viewed' : 'Upcoming'

          return (
            <button
              aria-current={index === currentIndex ? 'step' : undefined}
              aria-label={`${status}: ${step.label}`}
              className="progress-step"
              disabled={index > currentIndex}
              key={step.id}
              onClick={() => onSelectStep(index)}
              type="button"
            >
              <span className="progress-index">{index + 1}</span>
              <span>{step.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
