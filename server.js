const express = require("express")
const morgan = require("morgan")

const env = require("./src/config/env")
const AppError = require("./src/utils/appError")
const globalErrorHandler = require("./src/middlewares/globalErrorHandler")
const categoryRoute = require("./src/routes/categoryRoute")
const dbConnection = require("./src/config/database")


dbConnection()

const app = express()
app.use(express.json())


// middleware
if(env.NODE_ENV === "development"){
    app.use(morgan("dev"))
    console.log("mode: ", process.env.NODE_ENV)
}


// app routes
app.use("/api/v1/categories", categoryRoute)
app.all("/{*splat}", (req, res, next) => {
    next( new AppError(`cant find this route: ${req.originalUrl}`, 404))
})


// global error handling middleware
app.use(globalErrorHandler)

const server = app.listen(env.PORT || 3001, () => {
    console.log("App Running On port 3001 !!")
})

// handling rejection
process.on("unhandledRejection", (err) => {
    console.error(`UnhandledRejection Error: ${err.name} | ${err.message}`)
    server.close(() => {
        console.error("Server closed due to unhandled rejection")
        process.exit(1)
    })
})

