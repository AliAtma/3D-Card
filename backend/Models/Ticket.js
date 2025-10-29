const mongoose = require('mongoose')

const TicketInfo = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
    name: String,
    seatType: String, 
    seatPrice: String,
    seat: [{row: Number, seatRow: Number}]
})

const TicketModel = mongoose.model("ticket", TicketInfo)
module.exports = TicketModel
