export const appError = (status, message) => {
    const error = new Error(message || "required details not found");
    error.status = status;

    throw error;
};


export const responseUser = (res, status, data) => {
    res.status(status || 200).json(data)
};

export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    }
};

export const globalErrorHandler = (err, req, res, next) => {
    console.log(err.message, err);
    res.status(err.status || 500).json({msg: err.message || "Internal Error"});
};