

function StudentCard({ student, onEdit, onDelete }) {
    const initials = student.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <tr>
            <td>
                <div className="table-student-info">
                    <div className="student-avatar">{initials}</div>

                    <div>
                        <strong>{student.name}</strong>
                        <small>Student ID: {student.id}</small>
                    </div>
                </div>
            </td>

            <td>{student.email}</td>

            <td>
                <span className="course-badge">
                    {student.course}
                </span>
            </td>

            <td>
                <div className="table-actions">
                    <button
                        className="table-edit-button"
                        onClick={() => onEdit(student)}
                    >
                        Edit
                    </button>

                    <button
                        className="table-delete-button"
                        onClick={() => onDelete(student.id)}
                    >
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default StudentCard;
