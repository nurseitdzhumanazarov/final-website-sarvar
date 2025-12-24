import { useParams, Link } from "react-router-dom";
import students from "../data/students";

function StudentDetail() {
    const { id } = useParams();
    const student = students.find(s => s.id === Number(id));

    if (!student) return <p>Student not found</p>;

    return (
        <div className="container mt-4">
            <Link to="/" className="btn btn-secondary mb-3">
                ← Back
            </Link>

            <div className="card p-4 text-center shadow">
                <img
                    src={student.image}
                    alt={student.fullName}
                    className="rounded-circle mx-auto"
                    style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />

                <h3 className="mt-3">{student.fullName}</h3>
                <p><b>Group:</b> {student.group}</p>
                <p><b>Year:</b> {student.year}</p>
                <p><b>GPA:</b> {student.gpa}</p>
            </div>
        </div>
    );
}

export default StudentDetail;
