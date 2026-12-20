import { appError } from "../utils/handlers.utils.js";
import db from "../models/index.cjs";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
import bcrypt from "bcrypt";

config();

const { User } = db;
const { SECRET_KEY } = process.env;

const createToken = (id) => {
    const token = jwt.sign({id}, SECRET_KEY, { expiresIn: "24h"})
    return token
};

export const loginService = async (email, password) => {
    const user = await User.scope({ method: ["fetchEmail", email]}).findOne();

    if(!user) appError(400, "invalid credentials");
    
    const verifyPassword = await bcrypt.compare(password, user.password);

    if(!verifyPassword) appError(400, "invalid credentials");

    const token = createToken(user.id);

    return { msg: "user successfully loggedIn", data: token };
};

export const registerService = async (email, password, username, role) => {
    const user = await User.scope({ method: ["fetchEmail", email]}).findOne();

    if(user) appError(400, "email already taken");
    
    const newUser = await User.create({ email, password, username, role })
    const token = createToken(newUser.id);

    return { msg: "user successfully registered", data: token };
};