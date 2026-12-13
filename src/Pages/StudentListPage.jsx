import { useStudents } from "../Context/StudentContext";

export default function StudentListPage() {
  const { students, addToFavourite, isFavourite } = useStudents();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Student List</h1>
      <p className="text-gray-600 mb-6">
        Select students to add them to your global favourites list.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {students.map((student) => {
          const added = isFavourite(student.id);

          return (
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
                onClick={() => addToFavourite(student)}
                disabled={added}
                className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                  added
                    ? "bg-green-100 text-green-700 cursor-not-allowed"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
                }`}
              >
                {added ? "Added ✓" : "Add to Favourite"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}









