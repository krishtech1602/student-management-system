

function StudentForm({
                         name,
                         setName,
                         email,
                         setEmail,
                         course,
                         setCourse,
                         errors,
                         editId,
                         onSubmit,
                         onCancel
                     }) {
    return (
        <div className="modal-overlay" onClick={onCancel}>

            <div
                className="student-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-header">
                    <div>
                        <h2>
                            {editId !== null ? "Edit Student" : "Add New Student"}
                        </h2>
                        <p>Enter the student details below.</p>
                    </div>

                    <button
                        type="button"
                        className="close-button"
                        onClick={onCancel}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={onSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && (
                        <p className="error-message">{errors.name}</p>
                    )}

                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && (
                        <p className="error-message">{errors.email}</p>
                    )}

                    <label>Course</label>
                    <input
                        type="text"
                        placeholder="Enter course name"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    />
                    {errors.course && (
                        <p className="error-message">{errors.course}</p>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="primary-button">
                            {editId !== null ? "Save Changes" : "Add Student"}
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default StudentForm;
