import { createEventService, getEventService, fetchEventsService, updateEventService, deleteEventService } from "../services/event.services.js";
import { appError, responseUser } from "../utils/handlers.utils.js";
import { filterEventData } from "../validations/verifyReqData.validations.js";

export const createEvent = async (req, res) => {
    const { eventName, location, description, totalSlots, ticketPrice, startDate } = req.body;
    const userId = req.userId;

    if(!eventName || !location || !description || !totalSlots  || !ticketPrice || !startDate) appError(400);

    const response = await createEventService(eventName, location, description, totalSlots, ticketPrice, startDate, userId);

    responseUser(res, 201, response);
};

export const getEvent = async (req, res) => {
    const { id } = req.params;
    
    if(!id) appError(400);

    const response = await getEventService(id);

    responseUser(res, 200, response);
};

export const fetchEvents = async (req, res) => {
    const response = await fetchEventsService();

    responseUser(res, 200, response)
};

export const updateEvent = async (req, res) => {    
    const data = filterEventData(req.body);
    const { id } = req.params;
    const userId = req.userId; 
    
    if(!data || !id) appError(400);

    const response = await updateEventService(data, id, userId);

    responseUser(res, 200, response);
}

export const deleteEvent = async (req, res) => {
    const { id } = req.params;
    
    if(!id) appError(400);

     const response = await deleteEventService(id);

    responseUser(res, 200, response);
};