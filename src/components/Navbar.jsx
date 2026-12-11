
import { NavLink, useMatch } from 'react-router-dom'

function Navbar() {
  const paginaDetalhes = useMatch('/item/:id')

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-colors ${
      isActive
        ? 'bg-purple-100 text-purple-700 font-semibold'
        : 'text-gray-600 hover:bg-gray-100'
    }`

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">

        <h1 className="text-2xl font-bold text-purple-700">
          Explore.
        </h1>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Início
          </NavLink>

          <NavLink
            to="/itens"
            className={({ isActive }) =>
              linkClass({
                isActive: isActive || Boolean(paginaDetalhes),
              })
            }
          >
            Listagem
          </NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
