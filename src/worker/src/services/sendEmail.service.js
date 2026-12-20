import { config } from "dotenv";
import transporter from "../config/email.config.js";

config();

export const sendEmail = async (data, type) => {

    const isBooking = type === "booking";

    // Test environment: don't send real emails
    if (process.env.NODE_ENV === "test") {
        console.log("TEST EMAIL:", {
            type,
            to: data.email,
            subject: isBooking
                ? "Booking Confirmation"
                : "Event Update Notification",
            ...data
        });

        return;
    }

    // Development and production: send real emails
    const info = await transporter.sendMail({
        from: {
    name: "Event Booking",
    address: process.env.SMTP_FROM
},
        to: data.email,

        subject: isBooking
            ? "Booking Confirmation"
            : "Event Update Notification",

        html: `
            <h2>Hello ${data.username},</h2>
            <h3>${isBooking ? "Your Booking is Confirmed!" : "Event Details Updated"}</h3>
            <h3>${data.eventName}</h3>
            <p><strong>Date:</strong> ${data.startDate}</p>
            <p><strong>Location:</strong> ${data.location}</p>
            <p><strong>Description:</strong> ${data.description || "N/A"}</p>
            <p><strong>Ticket Price:</strong> ₹${data.ticketPrice}</p>

            ${isBooking ? `
                <p><strong>Tickets Booked:</strong> ${data.totalSlotsBooked}</p>
                <p><strong>Total Amount:</strong> ₹${data.totalTicketPrice / 100}</p>
            ` : ""}

            <p>Thank you for using our Event Booking platform.</p>
        `
    });

    console.log("Email sent:", info.messageId);
    console.log("Accepted:", info.accepted);
    console.log("Rejected:", info.rejected);
};
