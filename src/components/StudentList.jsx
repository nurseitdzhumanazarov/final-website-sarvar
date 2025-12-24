import { useState } from "react";
import students from "../data/students";
import StudentCard from "./StudentCard";

function StudentList() {
    const [showAll, setShowAll] = useState(false);

    const visibleStudents = showAll ? students : students.slice(0, 8);

    return (
        <div className="container mt-4">
            <h3 className="text-center fw-bold mb-4">Students Catalog</h3>

            <div className="row">
                {visibleStudents.map(student => (
                    <StudentCard key={student.id} student={student} />
                ))}
            </div>

            {!showAll && (
                <div className="text-center mt-3">
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => setShowAll(true)}
                    >
                        See more students
                    </button>
                </div>
            )}
        </div>
    );
}

export default StudentList;
