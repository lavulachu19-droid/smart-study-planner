
import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import authroute from "./routes/authRoute.js";
import sessionRouter from "./routes/sessionRouter.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Auth routes
app.use("/api/auth", authroute);

// Study session routes
app.use("/api/sessions", sessionRouter);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();
