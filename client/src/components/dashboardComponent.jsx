
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

export const DashBoardComponent = () => {
    const [sessions, setSessions] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [editSession, setEditSession] = useState(null);

    const token = localStorage.getItem("token");

    const celebrate = () => {
        confetti({
            particleCount: 150,
            spread: 100,
            startVelocity: 45,
            origin: { y: 0.6 }
        });
    };

    // FETCH ALL STUDY SESSIONS
    const fetchSessions = async () => {
        if (!token) {
            setMessage("Please login to view your sessions.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:3000/api/sessions",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setSessions(
                    Array.isArray(data) ? data : data.sessions || []
                );
                setMessage("");
            } else {
                setMessage(data.message || "Unable to load sessions");
            }
        } catch {
            setMessage("Server connection failed.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSessions();
    }, []);

    // UPDATE SESSION STATUS
    const updateStatus = async (session) => {
        const newStatus =
            session.status === "Completed" ? "Pending" : "Completed";

        try {
            const response = await fetch(
                `http://localhost:3000/api/sessions/${session._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                if (newStatus === "Completed") {
                    celebrate();
                }

                fetchSessions();
            } else {
                setMessage(data.message || "Unable to update status");
            }
        } catch {
            setMessage("Server connection failed.");
        }
    };

    // DELETE SESSION
    const deleteSession = async (id) => {
        if (!window.confirm("Are you sure you want to delete this session?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/sessions/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                fetchSessions();
            } else {
                setMessage(data.message || "Unable to delete session");
            }
        } catch {
            setMessage("Server connection failed.");
        }
    };

    // EDIT SESSION
    const handleEdit = (session) => {
        setEditSession({
            ...session,
            studyDate: new Date(session.studyDate).toLocaleDateString("en-CA")
        });
    };

    // SAVE EDITED SESSION
    const saveEdit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:3000/api/sessions/${editSession._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        subject: editSession.subject,
                        topic: editSession.topic,
                        studyDate: editSession.studyDate,
                        duration: Number(editSession.duration),
                        reminderTime: editSession.reminderTime
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setEditSession(null);
                setMessage("Session updated successfully!");
                fetchSessions();
            } else {
                setMessage(data.message || "Unable to update session");
            }
        } catch {
            setMessage("Server connection failed.");
        }
    };

    // TODAY'S DATE
    const today = new Date().toLocaleDateString("en-CA");

    // TODAY'S STUDY SESSIONS
    const todaySessions = sessions.filter(
        s => new Date(s.studyDate).toLocaleDateString("en-CA") === today
    );

    // DAILY PROGRESS CALCULATION
    const completedCount = todaySessions.filter(
        s => s.status === "Completed"
    ).length;

    const pendingCount = todaySessions.length - completedCount;

    const progress = todaySessions.length
        ? Math.round((completedCount / todaySessions.length) * 100)
        : 0;

    if (loading) {
        return (
            <h3 className="text-center mt-5">
                Loading Dashboard...
            </h3>
        );
    }

    return (
        <div className="container mt-4">

            <h2 className="mb-4">Student Dashboard</h2>

            {message && (
                <div className="alert alert-info">
                    {message}
                </div>
            )}

            {/* TOTAL SESSIONS */}
            <div className="row mb-4">

                <div className="col-md-4 mb-3">
                    <div className="card p-3 text-center">
                        <h5>Total Sessions</h5>
                        <h2>{sessions.length}</h2>
                    </div>
                </div>

                {/* TODAY COMPLETED */}
                <div className="col-md-4 mb-3">
                    <div className="card p-3 text-center">
                        <h5>Today's Completed</h5>
                        <h2 className="text-success">
                            {completedCount}
                        </h2>
                    </div>
                </div>

                {/* TODAY PENDING */}
                <div className="col-md-4 mb-3">
                    <div className="card p-3 text-center">
                        <h5>Today's Pending</h5>
                        <h2 className="text-warning">
                            {pendingCount}
                        </h2>
                    </div>
                </div>

            </div>

            {/* DAILY PROGRESS */}
            <div className="card p-3 mb-4">

                <h5>Daily Progress</h5>

                <h3>{progress}%</h3>

                <div className="progress">
                    <div
                        className="progress-bar bg-success"
                        style={{ width: `${progress}%` }}
                    >
                        {progress}%
                    </div>
                </div>

                <p className="mt-2 mb-0">
                    {completedCount} out of {todaySessions.length} sessions completed today.
                </p>

            </div>

            {/* TODAY'S SESSIONS */}
            <h4 className="mb-3">
                Today's Study Sessions
            </h4>

            {todaySessions.length === 0 && (
                <p>No study sessions scheduled for today.</p>
            )}

            {todaySessions.map(session => (

                <div className="card p-3 mb-3" key={session._id}>

                    <h5>{session.subject}</h5>

                    <p>
                        <strong>Topic:</strong> {session.topic}
                    </p>

                    <p>
                        <strong>Duration:</strong> {session.duration} minutes
                    </p>

                    <p>
                        <strong>Reminder:</strong> {session.reminderTime}
                    </p>

                    <p>
                        <strong>Status:</strong> {session.status}
                    </p>

                    <div>

                        <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => updateStatus(session)}
                        >
                            {session.status === "Completed"
                                ? "Mark Pending"
                                : "Mark Completed"}
                        </button>

                        <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => handleEdit(session)}
                        >
                            Edit
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteSession(session._id)}
                        >
                            Delete
                        </button>

                    </div>

                </div>

            ))}

            {/* EDIT SESSION FORM */}
            {editSession && (

                <div className="card p-4 mt-4 mb-4">

                    <h4>Edit Study Session</h4>

                    <form onSubmit={saveEdit}>

                        <label>Subject</label>

                        <input
                            className="form-control mb-3"
                            value={editSession.subject}
                            onChange={e => setEditSession({
                                ...editSession,
                                subject: e.target.value
                            })}
                            required
                        />

                        <label>Topic</label>

                        <input
                            className="form-control mb-3"
                            value={editSession.topic}
                            onChange={e => setEditSession({
                                ...editSession,
                                topic: e.target.value
                            })}
                            required
                        />

                        <label>Study Date</label>

                        <input
                            type="date"
                            className="form-control mb-3"
                            value={editSession.studyDate}
                            onChange={e => setEditSession({
                                ...editSession,
                                studyDate: e.target.value
                            })}
                            required
                        />

                        <label>Duration (Minutes)</label>

                        <input
                            type="number"
                            min="1"
                            className="form-control mb-3"
                            value={editSession.duration}
                            onChange={e => setEditSession({
                                ...editSession,
                                duration: e.target.value
                            })}
                            required
                        />

                        <label>Reminder Time</label>

                        <input
                            type="time"
                            className="form-control mb-3"
                            value={editSession.reminderTime}
                            onChange={e => setEditSession({
                                ...editSession,
                                reminderTime: e.target.value
                            })}
                            required
                        />

                        <button
                            className="btn btn-success me-2"
                            type="submit"
                        >
                            Save Changes
                        </button>

                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => setEditSession(null)}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            )}

        </div>
    );
};
