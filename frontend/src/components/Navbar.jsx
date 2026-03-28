import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center px-10">
      <h1 className="text-xl font-bold text-blue-600">TaskFlow</h1>
      {token && (
        <button 
          onClick={handleLogout} 
          className="bg-red-50 text-red-600 px-4 py-2 rounded-md border border-red-200 hover:bg-red-600 hover:text-white transition"
        >
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;