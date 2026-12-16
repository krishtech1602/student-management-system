

import StudentCard from './StudentCard';

function StudentList({ students, onEdit, onDelete }) {
    return (
        <div className="student-table-wrapper">

            <table className="student-table">

                <thead>
                <tr>
                    <th>Student</th>
                    <th>Email Address</th>
                    <th>Course</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {students.length === 0 ? (
                    <tr>
                        <td colSpan="4" className="empty-message">
                            No students found.
                        </td>
                    </tr>
                ) : (
                    students.map((student) => (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))
                )}
                </tbody>

            </table>

        </div>
    );
}

export default StudentList;
