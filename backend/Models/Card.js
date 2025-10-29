const mongoose = require('mongoose')

const CardInfo = new mongoose.Schema({
    name: String,
    cardNumber: String, 
    expDate: [{month: String, year:String}],
    totalPay: Number
})

const CardModel = mongoose.model("Card", CardInfo)
module.exports = CardModel
