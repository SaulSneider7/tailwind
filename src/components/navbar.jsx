import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="bg-gray-900 text-white rounded-lg p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">LOGO</div>
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
          <li><Link to="/producto" className="hover:text-gray-300">Products</Link></li>
          <li><Link to="/about" className="hover:text-gray-300">About</Link></li>
          <li><Link to="/contacto" className="hover:text-gray-300">Contact</Link></li>
        </ul>
        <div className="flex space-x-4">
          <button className="hover:text-gray-300">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
          <button className="hover:text-gray-300">
            <i className="fa-solid fa-bookmark"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;