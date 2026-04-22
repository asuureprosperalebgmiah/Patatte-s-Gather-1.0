import { NavLink } from 'react-router-dom'
import { appRoutes } from '../../data/navigation'

function DevNavigation() {
  return (
    <nav className="flex flex-wrap gap-3">
      {appRoutes.map((route) => (
        <NavLink
          key={route.path}
          to={route.path}
          className={({ isActive }) =>
            `rounded-full px-4 py-2 text-sm font-medium transition ${
              isActive
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
            }`
          }
        >
          {route.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default DevNavigation
