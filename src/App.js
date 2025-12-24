import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<StudentList />} />
                <Route path="/students/:id" element={<StudentDetail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;