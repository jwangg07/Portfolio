// Coordinates follow the 16:9 thumbnail crops. The gallery always shows the original files.
export default function PreviewMotion({ effect }: { effect: 'letter' | 'route' }) {
  return (
    <svg className="preview-motion" aria-hidden="true" viewBox="0 0 400 225">
      {effect === 'letter' ? (
        <g className="delivery">
          <path fill="#241534" d="M-13-9h26V9h-26z" />
          <path fill="#fff6d5" d="M-11-7h22V7h-22z" />
          <path fill="#efaf7c" d="M-11 5h22v2h-22z" />
          <path stroke="#813f29" fill="none" strokeWidth="2" d="m-11-7 11 8 11-8" />
          <path fill="#fb5141" d="M-4-2h3v1h2v-1h3v4H2v2h-4V2h-2z" />
        </g>
      ) : (
        <g className="mail-route">
          <path d="M110 68Q174 0 230 100Q255 48 281 76" fill="none" stroke="white" strokeWidth="4" />
          <path d="M110 68Q174 0 230 100Q255 48 281 76" fill="none" stroke="#4059e5" strokeWidth="2" strokeDasharray="4 3" />
          <g fill="#4059e5" stroke="white" strokeWidth="2">
            <circle cx="110" cy="68" r="5" /><circle cx="230" cy="100" r="5" /><circle cx="281" cy="76" r="5" />
          </g>
        </g>
      )}
    </svg>
  )
}
