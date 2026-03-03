import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">♟️ Swiss Platform</h1>

      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        <Link to="/login" className="hover:text-blue-400">
          Login
        </Link>
        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>
      </div>
    </nav>
  )
}

export default Navbar