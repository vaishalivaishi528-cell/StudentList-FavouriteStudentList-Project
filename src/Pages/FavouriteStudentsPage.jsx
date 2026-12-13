import { Link } from "react-router-dom";
import { useStudents } from "../Context/StudentContext";

export default function FavouriteStudentsPage() {
  const { favourites, removeFromFavourite } = useStudents();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Favourite Students
      </h1>
      <p className="text-gray-600 mb-6">
        Manage your shortlisted favourite students.
      </p>

      {/* Conditional Rendering */}
      {favourites.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-lg p-10 text-center">
          <p className="text-gray-600 text-lg font-medium mb-4">
            No favourite students added yet
          </p>
          <Link
            to="/"
            className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition"
          >
            Browse Student List
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favourites.map((student) => (
            <div
              key={student.id}
              className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {student.name}
                </h2>
                <p className="text-sm text-gray-500">
                  Roll No: <span className="font-medium">{student.rollNumber}</span>
                </p>
              </div>

              <button
                onClick={() => removeFromFavourite(student.id)}
                className="px-4 py-2 rounded-md text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}