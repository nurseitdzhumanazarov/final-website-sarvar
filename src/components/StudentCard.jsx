import { Link } from "react-router-dom";

function StudentCard({ student }) {
    return (
        <div className="col-md-3 mb-4">
            <div className="card text-center p-3 shadow-sm">
                <img
                    src={student.image}
                    alt={student.fullName}
                    className="rounded-circle mx-auto"
                    style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />

                <h5 className="mt-3">{student.fullName}</h5>
                <p className="text-muted mb-1">Group: {student.group}</p>

                <div className="d-flex justify-content-center gap-2 mb-3">
                    <span className="badge bg-primary">Year {student.year}</span>
                    <span className="badge bg-success">{student.gpa}</span>
                </div>

                <Link to={`/students/${student.id}`} className="btn btn-primary">
                    View details
                </Link>
            </div>
        </div>
    );
}

export default StudentCard;
