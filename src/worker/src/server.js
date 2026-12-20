import "./workers/email.workers.js";
import express from "express";

const app = express();

app.get("/", (req, res) => res.send("Worker is live"));

app.listen(process.env.PORT || 3001, () => {
    console.log(`Worker is running on port ${process.env.PORT || 3001}`);
});