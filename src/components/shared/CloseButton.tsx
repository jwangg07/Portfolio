export default function CloseButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="icon-button dialog-close"
      aria-label={label}
      onClick={event => event.currentTarget.closest('dialog')?.close()}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M5 5l14 14M19 5 5 19" />
      </svg>
    </button>
  )
}
