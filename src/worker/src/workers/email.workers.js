import "dotenv/config";
import { Worker } from "bullmq";
import connection from "../config/ioredis.config.js";
import { sendEmail } from "../services/sendEmail.service.js";


const emailWorker = new Worker("email", async (job) => {

    switch (job.name) {
        case "emailJob":
            await sendEmail(job.data, "booking");
            break;

        case "eventUpdateNotification":
            await sendEmail(job.data, "update");
            break;

        default:
            throw new Error(`Unknown job: ${job.name}`);
    }

}, { connection, concurrency: 5 });

emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
});

emailWorker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err.message);
});

emailWorker.on("error", (err) => {
    console.error("Worker error:", err);
});

console.log("Email worker started");