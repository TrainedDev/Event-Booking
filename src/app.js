import express from 'express';
import userRoutes from "./routes/user.routes.js";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import { globalErrorHandler } from './utils/handlers.utils.js';
import db from "./models/index.cjs";

const app = express();
const { sequelize } = db;

app.use(express.json());

app.get("/", (req, res ) => res.send("server is live"))

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/event", eventRoutes);
app.use("/api/v1/booking", bookingRoutes);

sequelize.authenticate().then(() => console.log("successfully connected to database")).catch((error) => console.log("failed to connect database", error))

app.use(globalErrorHandler)

export default app;