const mongoose = require('mongoose')

const ItemInfo = new mongoose.Schema({
    name: String,
    image: String, 
    info: String,
    category: [String]
})

const ItemModel = mongoose.model("item", ItemInfo)
module.exports = ItemModel
