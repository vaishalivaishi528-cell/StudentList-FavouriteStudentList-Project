import { createContext, useContext, useState } from "react";

// 1. Create Context
const StudentContext = createContext();

// Initial array of student objects
const initialStudents = [
  { id: 1, name: "Vaishali", rollNumber: "CS101" },
  { id: 2, name: "Priya", rollNumber: "CS102" },
  { id: 3, name: "Gopika", rollNumber: "CS103" },
  { id: 4, name: "Rakshit", rollNumber: "CS104" },
  { id: 5, name: "Subiksha", rollNumber: "CS105" },
  { id: 6, name: "Naren", rollNumber: "CS106" },
];

export function StudentProvider({ children }) {
  const [students] = useState(initialStudents);
  const [favourites, setFavourites] = useState([]);

  // Add student to favourites (prevents duplicates)
  const addToFavourite = (student) => {
    setFavourites((prev) => {
      const alreadyExists = prev.some((item) => item.id === student.id);
      if (alreadyExists) return prev;
      return [...prev, student];
    });
  };

  // Remove student from favourites
  const removeFromFavourite = (id) => {
    setFavourites((prev) => prev.filter((student) => student.id !== id));
  };

  // Helper to check if a student is already favourited
  const isFavourite = (id) => {
    return favourites.some((student) => student.id === id);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favourites,
        addToFavourite,
        removeFromFavourite,
        isFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// Custom hook for easy access to StudentContext
export function useStudents() {
  return useContext(StudentContext);
}