
import express from "express";

import {
    addSession,
    getSessions,
    updateSession,
    deleteSession
} from "../controllers/sessionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addSession);
router.get("/", protect, getSessions);
router.put("/:id", protect, updateSession);
router.patch("/:id", protect, updateSession);
router.delete("/:id", protect, deleteSession);

export default router;
