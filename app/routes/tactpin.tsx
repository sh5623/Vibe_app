import { useLocation } from 'react-router'

export function meta() {
  return [
    { title: 'Tactpin — Many agents. One way to work.' },
    {
      name: 'description',
      content:
        'Choose which instructions your agents share. Use Tactpin in compatible apps and terminals with a work folder you own.',
    },
  ]
}

// On Vercel the full document is served directly with its social tags.
// Keep client-side navigation and the dev server on the same isolated styles.
export default function Tactpin() {
  const location = useLocation()
  return (
    <iframe
      title="Tactpin"
      src={`/tactpin-assets/index.html${location.search}${location.hash}`}
      className="fixed inset-0 block h-dvh w-full border-0"
      allow="clipboard-write"
    />
  )
}
