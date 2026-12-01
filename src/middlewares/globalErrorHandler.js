
const env = require("../config/env")

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500
    if(env.NODE_ENV === "development") {
        sendErrorForDev(err, res)
    }else {
        sendErrorForProd(err, res)

    }
    
}

const sendErrorForDev = (err, res) => {
    return res.status(err.statusCode).json({
        status: err.status || "error",
        message: err.isOperational ? err.message : "Internal Server Error",
        error: err,
        stack: err.stack
    })
}

const sendErrorForProd = (err, res) => {
    return res.status(err.statusCode).json({
        status: err.status || "error",
        message: err.isOperational ? err.message : "Internal Server Error"
    })
}
module.exports = globalErrorHandler