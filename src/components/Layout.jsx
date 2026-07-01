import { NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive
      ? 'bg-blue-500 text-white'
      : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
  }`;

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Generator
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default Layout;
