import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Sorting from './pages/Sorting.jsx'
import Pathfinding from './pages/Pathfinding.jsx'

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Sorting />} />
          <Route path="/pathfinding" element={<Pathfinding />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
