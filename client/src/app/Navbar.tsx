import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex gap-4 bg-gray-900 p-4 text-white">
      <Link to="/">AccraTransit</Link>
      <Link to="/stations">Stations</Link>
      <Link to="/lines">Lines</Link>
      <Link to="/planner">Planner</Link>
      <Link to="/traffic">Traffic</Link>
      <Link to="/fares">Fares</Link>
      <Link to="/commutes">My Commutes</Link>
      <Link to="/login">Login</Link>
    </nav>
  )
}
