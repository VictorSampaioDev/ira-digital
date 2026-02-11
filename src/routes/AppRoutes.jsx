import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Historia from '../pages/Historia'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/historia" element={<Historia />} />
    </Routes>
  )
}

export default AppRoutes