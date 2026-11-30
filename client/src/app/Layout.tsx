import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import ActiveTripBar from '../features/trip/ActiveTripBar'

export default function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main><Outlet /></main>
      <ActiveTripBar />
    </div>
  )
}
