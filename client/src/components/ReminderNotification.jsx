
import { useEffect } from "react";

const ReminderNotification = () => {

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token || !("Notification" in window)) {
            return;
        }

        const requestPermission = async () => {
            if (Notification.permission === "default") {
                await Notification.requestPermission();
            }
        };

        requestPermission();

        const checkReminders = async () => {
            if (Notification.permission !== "granted") {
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

                if (!response.ok) return;

                const data = await response.json();

                const sessions = Array.isArray(data)
                    ? data
                    : data.sessions || [];

                const now = new Date();

                const today = [
                    now.getFullYear(),
                    String(now.getMonth() + 1).padStart(2, "0"),
                    String(now.getDate()).padStart(2, "0")
                ].join("-");

                const currentTime =
                    String(now.getHours()).padStart(2, "0") +
                    ":" +
                    String(now.getMinutes()).padStart(2, "0");

                sessions.forEach(session => {
                    const sessionDate = new Date(
                        session.studyDate
                    );

                    const date = [
                        sessionDate.getFullYear(),
                        String(sessionDate.getMonth() + 1).padStart(2, "0"),
                        String(sessionDate.getDate()).padStart(2, "0")
                    ].join("-");

                    const reminderKey =
                        `reminder-${session._id}-${today}`;

                    if (
                        date === today &&
                        session.reminderTime === currentTime &&
                        session.status !== "Completed" &&
                        !localStorage.getItem(reminderKey)
                    ) {
                        new Notification("📚 Study Reminder!", {
                            body: `Time to study ${session.subject} - ${session.topic}`,
                            icon: "/study-bg.png"
                        });

                        localStorage.setItem(reminderKey, "shown");
                    }
                });

            } catch (error) {
                console.error("Reminder error:", error);
            }
        };

        checkReminders();

        const interval = setInterval(checkReminders, 30000);

        return () => clearInterval(interval);

    }, []);

    return null;
};

export default ReminderNotification;
