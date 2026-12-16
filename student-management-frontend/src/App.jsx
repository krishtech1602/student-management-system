

import { useState, useEffect } from 'react';
import './App.css';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

const API_URL = "http://localhost:8080/api/students";

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [editId, setEditId] = useState(null);

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedCourse, setSelectedCourse] = useState("All");

    // Format backend data
    const formatStudent = (student) => ({
        id: student.id,
        name: `${student.firstName} ${student.lastName}`,
        email: student.email,
        course: student.course
    });

    // GET: Fetch all students
    const fetchStudents = async () => {
        try {
            setLoading(true);
            setApiError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch students");
            }

            const data = await response.json();
            setStudents(data.map(formatStudent));

        } catch (error) {
            setApiError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Student name is required";
        } else if (name.trim().split(/\s+/).length < 2) {
            newErrors.name = "Enter first name and last name";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Enter a valid email";
        }

        if (!course.trim()) {
            newErrors.course = "Course is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Prepare backend payload
    const getStudentPayload = () => {
        const nameParts = name.trim().split(/\s+/);

        return {
            firstName: nameParts[0],
            lastName: nameParts.slice(1).join(" "),
            email: email.trim(),
            course: course.trim()
        };
    };

    // Reset form
    const resetForm = () => {
        setName("");
        setEmail("");
        setCourse("");
        setEditId(null);
        setErrors({});
        setShowForm(false);
    };

    // Open Add Student form
    const openAddForm = () => {
        resetForm();
        setApiError("");
        setMessage("");
        setShowForm(true);
    };

    // POST: Add student
    const addStudent = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setApiError("");

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(getStudentPayload())
            });

            if (!response.ok) {
                throw new Error("Failed to add student");
            }

            const savedStudent = await response.json();

            setStudents((prev) => [
                ...prev,
                formatStudent(savedStudent)
            ]);

            resetForm();
            setMessage("Student added successfully!");

        } catch (error) {
            setApiError(error.message);
        }
    };

    // DELETE: Remove student
    const deleteStudent = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmed) return;

        try {
            setApiError("");

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Failed to delete student");
            }

            setStudents((prev) =>
                prev.filter((student) => student.id !== id)
            );

            if (editId === id) resetForm();

            setMessage("Student deleted successfully!");

        } catch (error) {
            setApiError(error.message);
        }
    };

    // Open Edit form
    const editStudent = (student) => {
        setName(student.name);
        setEmail(student.email);
        setCourse(student.course);
        setEditId(student.id);
        setErrors({});
        setApiError("");
        setMessage("");
        setShowForm(true);
    };

    // PUT: Update student
    const updateStudent = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setApiError("");

            const response = await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(getStudentPayload())
            });

            if (!response.ok) {
                throw new Error("Failed to update student");
            }

            const updatedStudent = await response.json();

            setStudents((prev) =>
                prev.map((student) =>
                    student.id === editId
                        ? formatStudent(updatedStudent)
                        : student
                )
            );

            resetForm();
            setMessage("Student updated successfully!");

        } catch (error) {
            setApiError(error.message);
        }
    };

    // Search and course filtering
    const courses = [
        "All",
        ...new Set(students.map((student) => student.course))
    ];

    const filteredStudents = students.filter((student) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.email.toLowerCase().includes(searchText);

        const matchesCourse =
            selectedCourse === "All" ||
            student.course === selectedCourse;

        return matchesSearch && matchesCourse;
    });

    const javaStudents = students.filter(
        (student) => student.course.toLowerCase().includes("java")
    ).length;

    const uniqueCourses = new Set(
        students.map((student) => student.course)
    ).size;

    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">S</div>
                    <span>Student<span className="brand-light">Hub</span></span>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <div className="nav-item active">
                    <span>▦</span> Dashboard
                </div>

                <div className="nav-item">
                    <span>♙</span> Students
                </div>

                <div className="nav-item">
                    <span>▤</span> Courses
                </div>

                <div className="sidebar-bottom">
                    <div className="profile-avatar">A</div>
                    <div>
                        <strong>Administrator</strong>
                        <small>Management Portal</small>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h2>Dashboard</h2>
                        <p>Student Management Overview</p>
                    </div>

                    <div className="admin-badge">
                        <div className="profile-avatar small">A</div>
                        <span>Admin</span>
                    </div>
                </header>

                <section className="welcome-section">
                    <div>
                        <h1>Welcome back, Admin! 👋</h1>
                        <p>Here's what's happening with your students today.</p>
                    </div>

                    <button className="primary-button" onClick={openAddForm}>
                        + Add New Student
                    </button>
                </section>

                {/* Notifications */}
                {apiError && (
                    <div className="alert error-alert">{apiError}</div>
                )}

                {message && (
                    <div className="alert success-alert">
                        {message}
                        <button onClick={() => setMessage("")}>×</button>
                    </div>
                )}

                {/* Statistics */}
                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon blue">♙</div>
                        <p>Total Students</p>
                        <h2>{students.length}</h2>
                        <small>Registered students</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon purple">▤</div>
                        <p>Available Courses</p>
                        <h2>{uniqueCourses}</h2>
                        <small>Unique courses</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">✓</div>
                        <p>Java Students</p>
                        <h2>{javaStudents}</h2>
                        <small>Enrolled in Java courses</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">◷</div>
                        <p>Other Students</p>
                        <h2>{students.length - javaStudents}</h2>
                        <small>Enrolled in other courses</small>
                    </div>

                </section>

                {/* Student Management */}
                <section className="table-section">

                    <div className="section-heading">
                        <div>
                            <h2>Student Directory</h2>
                            <p>Manage and view all registered students.</p>
                        </div>

                        <span className="record-count">
                            {filteredStudents.length} Records
                        </span>
                    </div>

                    <div className="table-toolbar">

                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                        >
                            {courses.map((item) => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All Courses" : item}
                                </option>
                            ))}
                        </select>

                    </div>

                    {loading ? (
                        <p className="loading-message">Loading students...</p>
                    ) : (
                        <StudentList
                            students={filteredStudents}
                            onEdit={editStudent}
                            onDelete={deleteStudent}
                        />
                    )}

                </section>

                <footer className="dashboard-footer">
                    StudentHub Management System · Built with React and Spring Boot
                </footer>

            </main>

            {/* Add/Edit Modal */}
            {showForm && (
                <StudentForm
                    name={name}
                    setName={(value) => {
                        setName(value);
                        setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    email={email}
                    setEmail={(value) => {
                        setEmail(value);
                        setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    course={course}
                    setCourse={(value) => {
                        setCourse(value);
                        setErrors((prev) => ({ ...prev, course: "" }));
                    }}
                    errors={errors}
                    editId={editId}
                    onSubmit={editId !== null ? updateStudent : addStudent}
                    onCancel={resetForm}
                />
            )}

        </div>
    );
}

export default App;

