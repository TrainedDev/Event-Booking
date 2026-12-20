import { Queue } from "bullmq";
import connection from "../config/ioredis.config.js";

const emailQueue = new Queue("email", { connection });

export default emailQueue;