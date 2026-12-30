import { useLocation } from 'react-router'

export function meta() {
  return [
    { title: 'Stillflow for Mac — Many agents. Your turn.' },
    {
      name: 'description',
      content:
        'Find the coding session waiting for you in Claude Code, Codex or Orca. Return to the original window, then check the result on your Mac.',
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
