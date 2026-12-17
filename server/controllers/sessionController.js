
import StudySession from "../models/studySessionModel.js";

// ADD STUDY SESSION
export const addSession = async (req, res) => {
    try {
        const { subject, topic, studyDate, duration, reminderTime } = req.body;

        if (!subject || !topic || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const session = await StudySession.create({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user.id
        });

        res.status(201).json({
            message: "Study session added successfully",
            session
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL STUDY SESSIONS
export const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user.id
        }).sort({ studyDate: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE STUDY SESSION
export const updateSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.status(200).json({
            message: "Session updated successfully",
            session
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE STUDY SESSION
export const deleteSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.status(200).json({
            message: "Session deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
