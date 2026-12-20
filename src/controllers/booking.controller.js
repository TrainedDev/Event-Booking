import { appError, responseUser } from "../utils/handlers.utils.js";
import { createBookingService, getBookingsService } from "../services/booking.services.js";

export const createBooking = async (req, res) => {
    const { totalSlotsBooked } = req.body;
    const userId = req.userId;
    const { id } = req.params;
    
    if(!id || !totalSlotsBooked) appError(400); 

    const response = await createBookingService(totalSlotsBooked, id, userId);

    responseUser(res, 201, response);
};

export const getBookings = async (req, res) => {
    const userId = req.userId;
    const response = await getBookingsService(userId);

    responseUser(res, 200, response);
}