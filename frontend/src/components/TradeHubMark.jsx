export default function TradeHubMark({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="SA TradeHub" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="tradehub-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19C6A3" />
          <stop offset="1" stopColor="#2878D0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#10243A" />
      <path d="M15 43L27 21L39 43" fill="none" stroke="url(#tradehub-gradient)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 43L41 21L53 43" fill="none" stroke="#F2B544" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="15" cy="43" r="4" fill="#19C6A3" />
      <circle cx="41" cy="21" r="4" fill="#F2B544" />
      <circle cx="53" cy="43" r="4" fill="#2878D0" />
    </svg>
  )
}
