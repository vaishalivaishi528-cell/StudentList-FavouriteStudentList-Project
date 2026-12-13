import { Link, useLocation } from "react-router-dom";
import { useStudents } from "../Context/StudentContext";

export default function Navbar() {
  const { favourites } = useStudents();
  const location = useLocation();

  return (
    <nav className="bg-indigo-600 text-white shadow-md sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold tracking-tight shrink-0">
          Student Portal
        </Link>

        <div className="flex items-center gap-10">
          <Link
            to="/"
            className={`font-medium transition whitespace-nowrap ${
              location.pathname === "/"
                ? "underline underline-offset-4 text-white"
                : "text-indigo-100 hover:text-white"
            }`}
          >
            Student List
          </Link>

          <Link
            to="/favourites"
            className={`flex items-center gap-2 font-medium transition whitespace-nowrap ${
              location.pathname === "/favourites"
                ? "underline underline-offset-4 text-white"
                : "text-indigo-100 hover:text-white"
            }`}
          >
            <span>Favourite Students</span>
            <span className="bg-white text-indigo-600 text-xs font-bold px-2 py-0.5 rounded-full">
              {favourites.length}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}