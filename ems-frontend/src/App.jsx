import "./App.css";
import HeaderComponent from "./components/HeaderComponent";
import ListStudentComponent from "./components/ListStudentComponent";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentComponent from "./components/StudentComponent";
import ListDepartmentComponent from "./components/ListDepartmentComponent";
import DepartmentComponent from "./components/DepartmentComponent";

function App() {
  return (
    <BrowserRouter>
      <HeaderComponent />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<ListStudentComponent />} />
          <Route path="/students" element={<ListStudentComponent />} />

          <Route path="/add-student" element={<StudentComponent />} />
          <Route path="/edit-student/:id" element={<StudentComponent />} />

          <Route
            path="/departments"
            element={<ListDepartmentComponent />}
          />

          <Route
            path="/add-department"
            element={<DepartmentComponent />}
          />

          <Route
            path="/edit-department/:id"
            element={<DepartmentComponent />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;