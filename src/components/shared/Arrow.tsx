type Direction = 'right' | 'left' | 'up-right' | 'up' | 'down'

export default function Arrow({ direction = 'right' }: { direction?: Direction }) {
  return (
    <svg aria-hidden="true" className={`arrow arrow-${direction}`} viewBox="0 0 24 24" fill="none">
      <path d="M3.5 12h17M13 4.5l7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
