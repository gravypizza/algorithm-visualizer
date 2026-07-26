import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="brand">algo<span>.viz</span></div>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        Sorting
      </NavLink>
      <NavLink to="/pathfinding" className={({ isActive }) => (isActive ? 'active' : '')}>
        Pathfinding
      </NavLink>
    </div>
  )
}
