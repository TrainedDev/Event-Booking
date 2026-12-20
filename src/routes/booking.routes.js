import { Router } from "express";
import { asyncHandler } from "../utils/handlers.utils.js";
import { verifyToken } from "../middlewares/verifyUser.middlewares.js";
import { createBooking, getBookings } from "../controllers/booking.controller.js";

const router = Router();

router.post("/create/:id", verifyToken, asyncHandler(createBooking));
router.get("/:id", verifyToken, asyncHandler(getBookings))

export default router;