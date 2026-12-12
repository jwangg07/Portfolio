export function PixelMark() {
  return (
    <svg className="pixel-mark" viewBox="0 0 29 35" fill="currentColor" aria-hidden="true">
      <path d="M12 0h5v5h-5zM18 0h5v5h-5zM24 0h5v5h-5zM18 6h5v5h-5z" />
      <path d="M18 12h5v5h-5zM18 18h5v5h-5zM18 24h5v5h-5zM18 30h5v5h-5z" opacity=".85" />
      <path d="M0 24h5v5H0zM0 30h5v5H0zM6 30h5v5H6zM12 30h5v5h-5z" opacity=".7" />
    </svg>
  )
}

const pieces = {
  t: 'M0 0h7v7H0zM8 0h7v7H8zM16 0h7v7h-7zM8 8h7v7H8z',
  l: 'M0 0h7v7H0zM0 8h7v7H0zM8 8h7v7H8zM16 8h7v7h-7z',
  s: 'M8 0h7v7H8zM16 0h7v7h-7zM0 8h7v7H0zM8 8h7v7H8z',
}

export function Piece({ shape }: { shape: keyof typeof pieces }) {
  return (
    <svg aria-hidden="true" className={`piece piece-${shape}`} viewBox="0 0 23 15" fill="currentColor">
      <path d={pieces[shape]} />
    </svg>
  )
}
