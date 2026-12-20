import db from "../models/index.cjs";
import emailQueue from "../qeues/email.qeues.js";
import { appError } from "../utils/handlers.utils.js";

const { User, Event, sequelize, Booking } = db;

export const createBookingService = async (totalSlotsBooked, id, userId) => {

    const bookingData = await sequelize.transaction(async (t) => {

        const event = await Event.findByPk(id, {
            transaction: t,
            lock: t.LOCK.UPDATE
        });

        if (!event) appError(404, "Event not found");

        if (totalSlotsBooked > event.totalSlots) {
            appError(400, `Not enough tickets. Available: ${event.totalSlots}`);
        }

        const totalTicketPrice = event.ticketPrice * totalSlotsBooked * 100;

        await Booking.create({
            totalSlotsBooked,
            totalTicketPrice,
            userId,
            eventId: id
        }, { transaction: t });

        event.totalSlots -= totalSlotsBooked;

        await event.save({ transaction: t });

        return {
            totalSlotsBooked,
            totalTicketPrice: totalTicketPrice / 100,
            userId,
            eventName: event.eventName,
            startDate: event.startDate,
            location: event.location,
            description: event.description
        };
    });

    const user = await User.findByPk(userId);

    const data = {
        email: user.email,
        username: user.username,
        ...bookingData
    };

    await emailQueue.add("emailJob", data, {
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 5000
        },
        removeOnComplete: 100,
        removeOnFail: 100
    });

    return { msg: "Event successfully booked" };
};

export const getBookingsService = async (id) => {
    const bookings = await User.scope("removePassword").findByPk(id, { include: [{
        model: Booking,
        as:"bookings",
        include: [{ model: Event , as: "bookedEvents"}]
    }]});

    return { msg: "bookings successfully fetched", data: bookings };s
}