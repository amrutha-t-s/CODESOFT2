import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const logout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 text-white px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">
          Quiz Maker
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/quizzes">Quizzes</Link>
          {userInfo ? (
            <>
              <span className="text-sm hidden sm:inline">
                Hi, {userInfo.name}
              </span>
              <Link to="/create">Create</Link>
              <button onClick={logout} className="bg-red-600 px-3 py-1 rounded">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
