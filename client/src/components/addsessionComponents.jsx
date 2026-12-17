
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AddSessionComponent = () => {
    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState("");
    const [reminderHour, setReminderHour] = useState("");
    const [reminderMinute, setReminderMinute] = useState("");
    const [ampm, setAmpm] = useState("AM");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            setMessage("Please login first.");
            return;
        }

        // Convert 12-hour time into 24-hour format
        let hour = Number(reminderHour);

        if (ampm === "AM" && hour === 12) {
            hour = 0;
        } else if (ampm === "PM" && hour !== 12) {
            hour += 12;
        }

        const convertedTime =
            String(hour).padStart(2, "0") + ":" + reminderMinute;

        try {
            const response = await fetch("http://localhost:3000/api/sessions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    subject,
                    topic,
                    studyDate,
                    duration: Number(duration),
                    reminderTime: convertedTime,
                    status: "Pending"
                })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Study session added successfully!");

                setSubject("");
                setTopic("");
                setStudyDate("");
                setDuration("");
                setReminderHour("");
                setReminderMinute("");
                setAmpm("AM");

                setTimeout(() => navigate("/dashboard"), 1000);
            } else {
                setMessage(data.message || "Unable to add session");
            }
        } catch (error) {
            setMessage("Server connection failed.");
        }
    };

    return (
        <div className="container mt-5">
            <div className="card p-4 mx-auto" style={{ maxWidth: "600px" }}>
                <h2 className="text-center mb-4">Add Study Session</h2>

                <form onSubmit={handleSubmit}>
                    <label className="form-label">Subject</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                    />

                    <label className="form-label">Topic</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        required
                    />

                    <label className="form-label">Study Date</label>
                    <input
                        type="date"
                        className="form-control mb-3"
                        value={studyDate}
                        onChange={(e) => setStudyDate(e.target.value)}
                        required
                    />

                    <label className="form-label">Duration (Minutes)</label>
                    <input
                        type="number"
                        min="1"
                        className="form-control mb-3"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                    />

                    <label className="form-label">Reminder Time</label>

                    <div className="d-flex gap-2 mb-3">
                        <select
                            className="form-select"
                            value={reminderHour}
                            onChange={(e) => setReminderHour(e.target.value)}
                            required
                        >
                            <option value="">Hour</option>
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(h => (
                                <option key={h} value={String(h).padStart(2, "0")}>
                                    {String(h).padStart(2, "0")}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select"
                            value={reminderMinute}
                            onChange={(e) => setReminderMinute(e.target.value)}
                            required
                        >
                            <option value="">Minute</option>
                            {Array.from({ length: 60 }, (_, i) => i).map(m => (
                                <option key={m} value={String(m).padStart(2, "0")}>
                                    {String(m).padStart(2, "0")}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select"
                            value={ampm}
                            onChange={(e) => setAmpm(e.target.value)}
                        >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Add Session
                    </button>
                </form>

                {message && <p className="text-center mt-3">{message}</p>}
            </div>
        </div>
    );
};
