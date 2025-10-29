import React, {useState, useMemo} from 'react'
import { Link, useParams } from 'react-router-dom'
import Cardbg from '../img/Card_bg.svg'
import Card from '../img//Mastercard-logo.png'
import Select from 'react-select'

const Payment = ({
      layout={
        rows:8,
        seatsPerRow:12,
        aislePosition: 5,
    },
    seatTypes={
        regular: { name: "Regular", price: 150, rows: [0,1,2]},
        premium: { name: "Premium", price: 250, rows: [3,4,5]},
        vip: { name: "VIP", price: 350, rows: [6,7]},
    },
    bookedSeats = [],
    currency = "₺",
    onBookingComplete = () => {},
    title = "Cinema Hall Booking",
 
}) => {

  const{productId} = useParams()
  const[month, setMonth] = useState([])
  const[year, setYear] = useState([])
  const[name, setName] = useState()
  const[cardNum, setCardNum] = useState()
  const[movie, setMovie] = useState()
  const[seatType, setSeatType] = useState()
  const[seatPrice, setSeatPrice] = useState()
  const[seat, setSeat] = useState([])

  const colors = [
    "blue",
    "purple",
    "yellow",
    "green",
    "red",
    "indigo",
    "pink",
    "gray"
  ]
  
  const getSeatType = (row) => {
    const seatTypeEntries = Object.entries(seatTypes)
    for(let i = 0; i < seatTypeEntries.length; i++){
      const [type, config] = seatTypeEntries[i]

      if(config.rows.includes(row)){
        const color = colors[i % colors.length];
        return {type, color, ...config}
      }
    }

    const [firstType, firstConfig] = seatTypeEntries[0]
    return{ type: firstType, color: colors[0], ...firstConfig}
  }

  const initializeSeats = useMemo(() => {
      const seats = [];
      for(let row = 0; row < layout.rows; row++){
        const seatRow = [];
        const seatTypeInfo= getSeatType(row)
  
        for(let seat = 0; seat<layout.seatsPerRow; seat++){
          const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
          seatRow.push({
            id:seatId,
            row,
            seat,
            type: seatTypeInfo?.type || "regular",
            price: seatTypeInfo?.price || 150,
            color: seatTypeInfo?.color || "blue",
            status: bookedSeats.includes(seatId) ? "booked" : "available",
            selected: false,
          });
        }
        seats.push(seatRow);
      }
      return seats;
    }, [layout, seatTypes, bookedSeats])

  const [selectedSeats, setSelectedSeats] = useState([])
  const [seats, setSeats] = useState(initializeSeats)

  const handleMonth = (selectedOptions) => {
    const values = selectedOptions ? selectedOptions.value : []
    setMonth(values)
    console.log("Seçilen Ay:", values)
  }

  const handleYear = (selectedOptions) => {
    const values = selectedOptions ? selectedOptions.value: []
    setYear(values)
    console.log("Seçilen Yıl:", values )
  }

  const optionsMonth = [
    {value: "1", label: "1"},
    {value: "2", label: "2"},
    {value: "3", label: "3"},
    {value: "4", label: "4"},
    {value: "5", label: "5"},
    {value: "6", label: "6"},
    {value: "7", label: "7"},
    {value: "8", label: "8"},
    {value: "9", label: "9"},
    {value: "10", label: "10"},
    {value: "11", label: "11"},
    {value: "12", label: "12"},
  ]

  const optionsYear = [
    {value: "2025", label:"2025"},
    {value: "2026", label:"2026"},
    {value: "2027", label:"2027"},
    {value: "2028", label:"2028"},
    {value: "2029", label:"2029"},
    {value: "2030", label:"2030"},
    {value: "2031", label:"2031"},
    {value: "2032", label:"2032"},
    {value: "2033", label:"2033"},
    {value: "2034", label:"2034"},
    {value: "2035", label:"2035"},
    {value: "2036", label:"2036"},
    {value: "2037", label:"2037"},
    {value: "2038", label:"2038"},
  ]



  const getTotalPrice = () => {
    return selectedSeats.reduce((total, seat) => total + seat.price, 0)
  }

  const handleBooking = () => {
    if(selectedSeats.length === 0) {
      alert("Please select at least one seat")
      return
    }
    setSeats((prevSeats) => {
      return prevSeats.map((row) =>
        row.map((seat) => {
          if(selectedSeats.some((selected) => selected.id === seat.id)){
            return{...seat, status: "booked", selected: false}
          }
          return seat
        }))
    })

    onBookingComplete({
      seats: selectedSeats,
      totalPrice: getTotalPrice(),
      seatIds: selectedSeats.map((seat) => seat.id)
    })

    alert(
      `succesfully booked ${selectedSeats.length} seat(s) for ${currency}${getTotalPrice()}`
    )

    setSelectedSeats([])
  }
  return (
    <div>
      <div className='mb-2'>
        <div className='w-96 h-56 m-auto bg-red-100 rounded-xl relative text-white'>
          <img className='relative object-cover w-full h-full rounded-xl' src={Cardbg}></img>
          <div className='w-full px-8 absolute top-8'>
            <div className='flex justify-between'>
              <div>
                <p className='font-light'>Name Surname</p>
                <p className='font-medium tracking-widest'>{name}</p>
              </div>
                <img className='w-14 h-14' src={Card}></img>
            </div>
            <div className='pt-6'>
              <p className='font-light'>Card Number</p>
              <p className='font-medium tracking-widest'>{cardNum}</p>
            </div>
            <div>
              <p className='font-light pt-2'>Date</p>
              <p className='font-medium tracking-widest'>{month}/{year}</p>
            </div>
            </div>
          </div>
        </div>
        <div className='bg-white p-0.5'></div>
        <div className='flex p-2'>
          <form>
            <h3 className='ml-2 text-sm font-medium text-white'>Credit Card</h3>
            <label className='ml-2 text-sm font-medium text-white'>Name Surname</label>
            <input placeholder='On Card Name' className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-70 p-2.5' onChange={(e) => setName(e.target.value)}></input>
            <label className='ml-2 text-sm font-medium text-white'>Card Number</label>
            <input placeholder='Card Number' className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-70 p-2.5' onChange={(e) => setCardNum(e.target.value)}></input>
            <div className='flex'>
              <div className='flex-col'>
                <label className='ml-2 text-sm font-medium text-white'>Expiration Date</label>
                <div className='flex'>
                  <Select className='w-20 mr-2' placeholder="Month" options={optionsMonth} value={optionsMonth.filter(o => month.includes(o.value))} onChange={handleMonth}></Select>
                  <Select className='w-25' placeholder="Year" options={optionsYear} value={optionsYear.filter(o => year.includes(o.value))} onChange={handleYear}></Select>
                </div>
              </div>
              <div className='pl-5'>
                <label className='ml-2 text-sm font-medium text-white'>CVV</label>
                <input placeholder='CVV*' className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-18 p-2'></input>
              </div>
            </div>
            <div className='flex'>
              <input type='checkbox'></input>
              <p className='text-white pl-2'>I have read and APPROVE</p>                  
            </div>
          </form>
          <div className='bg-white p-0.5 mx-2'></div>
          <div className='flex flex-col justify-between'>
            <div className='justify-center'>
              <h3 className='text-white ml-20 mb-4'>Fatura Özeti</h3>
              <p className='text-white'>Fatura İsmi: {name}</p>
              <p className='text-white'>Total: {currency}{getTotalPrice()}</p>
            </div>
            <button className='bg-amber-50 align-bottom w-68 h-10 rounded-2xl hover:bg-green-600' onClick={handleBooking}>PAY</button>
            </div>
          </div>
  </div>
  )
}

export default Payment