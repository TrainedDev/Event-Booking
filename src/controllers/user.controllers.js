import { loginService, registerService } from "../services/user.services.js";
import { appError, responseUser } from "../utils/handlers.utils.js";

export const login = async (req, res) => {
    const { email, password } = req.body;

    if(!email || !password) appError(400);

    const response = await loginService(email, password);

    responseUser(res, 200, response);
};

export const register = async (req, res) => {
    const { email, password, username, role } = req.body;

    if(!email || !password || !username || !role) appError(400);

    const response = await registerService(email, password, username, role);

    responseUser(res, 200, response);
};