import { useLocation } from 'react-router'

export function meta() {
  return [
    { title: 'Stillflow for Mac — Which agent needs you?' },
    {
      name: 'description',
      content:
        'Follow Claude, Codex, Gemini and Grok on your Mac. Sessions stay in place, timers show elapsed time and a pink knot marks questions.',
    },
  ]
}

// On Vercel the full document is served directly with its social tags.
// Keep client-side navigation and the dev server on the same isolated styles.
export default function Stillflow() {
  const location = useLocation()
  return (
    <iframe
      title="Stillflow for Mac"
      src={`/stillflow-assets/index.html${location.search}${location.hash}`}
      className="fixed inset-0 block h-dvh w-full border-0"
      allow="autoplay; fullscreen"
    />
  )
}
