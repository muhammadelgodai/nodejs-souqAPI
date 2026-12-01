const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category is required"],
        unique: [true, "Category must be unique"],
        minlenghth: [3, "Category must be at least 3 characters"],
        maxlenghth: [32, "Category must be at most 32 characters"]
    },
    slug: {
        type: String,
        lowercase: true
    },
    image: {
        type: String
    }
}, {timestamps: true})
const categoryModel = mongoose.model("Category", categorySchema)
module.exports = categoryModel