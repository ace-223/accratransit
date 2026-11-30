import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import LoginPage from '../features/auth/LoginPage'
import RegisterPage from '../features/auth/RegisterPage'
import ProfilePage from '../features/auth/ProfilePage'
import RoutePlannerPage from '../features/planner/RoutePlannerPage'
import StationDirectoryPage from '../features/stations/StationDirectoryPage'
import StationDetailPage from '../features/stations/StationDetailPage'
import LinesPage from '../features/lines/LinesPage'
import LineBuilderPage from '../features/lines/LineBuilderPage'
import TrafficFeedPage from '../features/traffic/TrafficFeedPage'
import FareLookupPage from '../features/fares/FareLookupPage'
import MyCommutesPage from '../features/commutes/MyCommutesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LinesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/planner" element={<RoutePlannerPage />} />
        <Route path="/stations" element={<StationDirectoryPage />} />
        <Route path="/stations/:id" element={<StationDetailPage />} />
        <Route path="/lines" element={<LinesPage />} />
        <Route path="/lines/new" element={<LineBuilderPage />} />
        <Route path="/traffic" element={<TrafficFeedPage />} />
        <Route path="/fares" element={<FareLookupPage />} />
        <Route path="/commutes" element={<MyCommutesPage />} />
      </Route>
    </Routes>
  )
}
