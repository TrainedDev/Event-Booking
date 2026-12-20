import jwt from "jsonwebtoken";
import { config } from "dotenv";
import db from "../models/index.cjs";
import { appError } from "../utils/handlers.utils.js";

config();

const { User } = db;
const { SECRET_KEY } = process.env;

export const verifyToken = async (req, res, next) => {
    try {

        const token = req.headers.authorization.split(" ")[1];
        
        if(!token) appError(401, "token not found");
        
        const decode = jwt.verify(token, SECRET_KEY);
        
        req.userId = decode.id;
        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
};

export const verifYUserRole = async (req, res, next) => {
    try {

        console.log(req.userId);
        const id = req.userId;
        const user = await User.findByPk(id);

        if (!user) {
            appError(404, "User not found");
        }
        if(user.role !== "event_organizer") appError(400, "not authorized");
        
        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
};