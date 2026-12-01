const mongoose = require("mongoose")
const env = require("./env")
const dbConnection = () => {
    mongoose.connect(env.DB_URL).then((conn) => {
    console.log("Database Connected !!", conn.connection.host)
})
}

module.exports = dbConnection