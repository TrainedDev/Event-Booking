import { Router } from "express";
import { asyncHandler } from "../utils/handlers.utils.js";
import { createEvent, deleteEvent, fetchEvents, getEvent, updateEvent } from "../controllers/event.controller.js";
import { verifyToken, verifYUserRole } from "../middlewares/verifyUser.middlewares.js";

const router = Router();

router.get("/", asyncHandler(fetchEvents));
router.get("/:id", asyncHandler(getEvent))
router.post("/create", verifyToken, verifYUserRole,asyncHandler(createEvent));
router.route("/:id")
.patch(verifyToken, verifYUserRole, asyncHandler(updateEvent))
.delete(verifyToken, verifYUserRole, asyncHandler(deleteEvent));

export default router;