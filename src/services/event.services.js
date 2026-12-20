import { appError } from "../utils/handlers.utils.js";
import db from "../models/index.cjs";
import emailQueue from "../qeues/email.qeues.js";

const { User, Event, Booking } = db;

export const createEventService = async (eventName, location, description, totalSlots, ticketPrice, startDate, userId) => {
    const event = await Event.create({ eventName, location, description, totalSlots, ticketPrice, startDate, userId });

    return { msg: "event successfully created", data: event };
};

export const getEventService = async (id) => {
    const event = await Event.findByPk(id);

    if(!event) appError(400, "event not found"); 

    return { msg: "event successfully fetched", data: event };
};

export const fetchEventsService = async () => {
    const events = await Event.findAll();

    return { msg: "events successfully fetched", data: events };
};

export const updateEventService = async (data, id, userId) => {

    const [updatedRows, updatedData] = await Event.update(data, {
        where: { id, userId },
        returning: true
    });

    if (!updatedRows) appError(404, "Event not found");

    const updatedEvent = updatedData[0];

    const bookings = await Booking.findAll({
        where: { eventId: id },
        include: [{
            model: User,
            as: "customer",
            attributes: ["email", "username"]
        }]
    });

    for (const booking of bookings) {
        await emailQueue.add("eventUpdateNotification", {
            email: booking.customer.email,
            username: booking.customer.username,
            eventName: updatedEvent.eventName,
            startDate: updatedEvent.startDate,
            location: updatedEvent.location,
            description: updatedEvent.description,
            ticketPrice: updatedEvent.ticketPrice / 100
        }, {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 5000
            },
            removeOnComplete: 100,
            removeOnFail: 100
        });
    }

    return {
        msg: "Event successfully updated and booked customers notified",
        data: updatedEvent
    };
};

export const deleteEventService = async (id) => {
      await Event.destroy({
        where: { id }
    });
    
    return { msg: "event successfully deleted" };
};