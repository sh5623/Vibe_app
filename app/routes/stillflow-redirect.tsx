import { Navigate, useLocation } from 'react-router'

export default function PreviousLink() {
  const { search, hash } = useLocation()
  return <Navigate to={`/stillflow${search}${hash}`} replace />
}
