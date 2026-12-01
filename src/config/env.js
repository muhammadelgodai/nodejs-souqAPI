require("dotenv").config()

const PORT = process.env.PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || "development";
const DB_URL = process.env.DB_URI


module.exports = {
    PORT,
    NODE_ENV,
    DB_URL
}
