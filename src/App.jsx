import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudentProvider } from "./Context/StudentContext";
import Navbar from "./Components/Navbar";
import StudentListPage from "./Pages/StudentListPage";
import FavouriteStudentsPage from "./Pages/FavouriteStudentsPage";

export default function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<StudentListPage />} />
              <Route path="/favourites" element={<FavouriteStudentsPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}