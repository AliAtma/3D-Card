const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const ItemModel = require('./Models/Item.js');
const app = express();
const TicketModel = require('./Models/Ticket.js');
const CardModel = require('./Models/Card.js');


app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/cinema',{
    useNewUrlParser: true,
    useUnifiedTopology: true
});

app.post('/addItem', (req, res) => {
    const {name, image, category, info} = req.body
    ItemModel.create({
        name: name,
        image: image,
        category: category,
        info: info
    })
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/addTicket/:id', (req,res) =>{
    const {id} = req.params
    const {name, seatType, seatPrice, seat} = req.body
    TicketModel.create({
        productId: id,
        name,
        seatType,
        seatPrice,
        seat
    })
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.get('/getItem', async (req, res) => {
    const items = await ItemModel.find()
    res.json(items)
})

app.get('/getSeat/:id', async (req, res) => {
    const {id} = req.params
    const ticket = await TicketModel.find({productId: id});
    res.json(ticket)
})

app.get('/getItems/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const info = await ItemModel.findById(id);
    res.json([info]);
  } catch (err) {
    console.error(err);
  }
});

app.post('/addCard', async (req, res) => {
  const { name, cardNumber, totalPay, expDate } = req.body;
  try {
    const result = await CardModel.create({ name, cardNumber, totalPay, expDate });
    res.status(201).json(result);
  } catch (err) {
    console.error('addCard error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(3001, () => {
    console.log("Server is Running")
})